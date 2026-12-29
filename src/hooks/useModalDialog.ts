import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export interface UseModalDialogOptions {
  open: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose?: () => void;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

const SCROLL_LOCK_CLASS = 'ff7-scroll-locked';

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'area[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  'summary:not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

let openModalCount = 0;
const modalStack: HTMLElement[] = [];

function lockBodyScroll(): () => void {
  if (typeof document === 'undefined') return () => {};
  openModalCount += 1;
  document.body.classList.add(SCROLL_LOCK_CLASS);
  return () => {
    openModalCount = Math.max(0, openModalCount - 1);
    if (openModalCount === 0) {
      document.body.classList.remove(SCROLL_LOCK_CLASS);
    }
  };
}

function isElementVisibleForFocus(el: HTMLElement): boolean {
  if (
    el.tabIndex < 0 ||
    el.hasAttribute('disabled') ||
    el.closest('[hidden], [aria-hidden="true"]')
  ) {
    return false;
  }
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    const computed = window.getComputedStyle(el);
    if (computed.visibility === 'hidden' || computed.visibility === 'collapse') {
      return false;
    }
    let node: HTMLElement | null = el;
    while (node) {
      if (window.getComputedStyle(node).display === 'none') {
        return false;
      }
      node = node.parentElement;
    }
  }
  return true;
}

type FocusableDomElement = Element & {
  focus: (options?: FocusOptions) => void;
};

function isFocusableDomElement(el: Element | null): el is FocusableDomElement {
  return el !== null && 'focus' in el && typeof el.focus === 'function';
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    isElementVisibleForFocus,
  );
}

export function useModalDialog(
  open: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onClose?: () => void,
  initialFocusRef?: RefObject<HTMLElement | null>,
): void;
export function useModalDialog(options: UseModalDialogOptions): void;
export function useModalDialog(
  openOrOptions: boolean | UseModalDialogOptions,
  containerRefArg?: RefObject<HTMLElement | null>,
  onCloseArg?: () => void,
  initialFocusRefArg?: RefObject<HTMLElement | null>,
): void {
  const isOptions = typeof openOrOptions === 'object' && openOrOptions !== null;
  const open = isOptions ? openOrOptions.open : openOrOptions;
  const containerRef = isOptions ? openOrOptions.containerRef : containerRefArg;
  const onClose = isOptions ? openOrOptions.onClose : onCloseArg;
  const initialFocusRef = isOptions
    ? openOrOptions.initialFocusRef
    : initialFocusRefArg;

  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || !containerRef || typeof document === 'undefined') return;
    const container = containerRef.current;
    if (!container) return;
    const activeContainer: HTMLElement = container;

    const previousActive = isFocusableDomElement(document.activeElement)
      ? document.activeElement
      : null;

    modalStack.push(activeContainer);
    const unlockScroll = lockBodyScroll();

    const preferredInitial = initialFocusRef?.current;
    if (
      preferredInitial &&
      activeContainer.contains(preferredInitial) &&
      isElementVisibleForFocus(preferredInitial)
    ) {
      preferredInitial.focus();
    } else {
      const focusables = getFocusableElements(activeContainer);
      const firstTarget = focusables[0] ?? activeContainer;
      firstTarget.focus();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (modalStack[modalStack.length - 1] !== activeContainer) return;

      if (e.key === 'Escape') {
        if (onCloseRef.current) {
          e.preventDefault();
          onCloseRef.current();
        }
        return;
      }

      if (e.key !== 'Tab') return;

      const focusables = getFocusableElements(activeContainer);
      if (focusables.length === 0) {
        e.preventDefault();
        activeContainer.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = isFocusableDomElement(document.activeElement)
        ? document.activeElement
        : null;

      if (e.shiftKey) {
        if (!active || active === first || !activeContainer.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !activeContainer.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      const idx = modalStack.lastIndexOf(activeContainer);
      if (idx !== -1) {
        modalStack.splice(idx, 1);
      }
      unlockScroll();

      const topRemaining = modalStack[modalStack.length - 1];
      if (topRemaining) {
        if (
          previousActive &&
          previousActive.isConnected &&
          topRemaining.contains(previousActive)
        ) {
          previousActive.focus({ preventScroll: true });
        } else {
          const remainingFocusables = getFocusableElements(topRemaining);
          (remainingFocusables[0] ?? topRemaining).focus({ preventScroll: true });
        }
      } else if (previousActive && previousActive.isConnected) {
        previousActive.focus({ preventScroll: true });
      }
    };
  }, [open, containerRef, initialFocusRef]);
}
