let supportsDisplayTransition: boolean | undefined;

/**
 * Probes whether discrete `display` transitions stay visible during exit.
 * Guards against Firefox's `transition-behavior: allow-discrete` partial support.
 */
function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

export function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.CSS?.supports?.("overlay", "auto")) && canTransitionDisplay();
}

/**
 * Closes a native `<dialog>` smoothly, animating exit via `[data-closing]`
 * when the browser lacks native `overlay` + discrete `display` exit support.
 */
export async function closeTopLayer(
  dialog: HTMLDialogElement | null,
  onAfterClose?: () => void
): Promise<void> {
  if (!dialog || !dialog.open) {
    onAfterClose?.();
    return;
  }

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
  onAfterClose?.();
}

/**
 * Attaches light-dismiss fallback for browsers lacking `<dialog closedby="any">`.
 */
export function attachClosedByFallback(
  dialog: HTMLDialogElement,
  onDismiss: () => void
): () => void {
  if ("closedBy" in HTMLDialogElement.prototype) {
    return () => {};
  }

  const isOutsideContent = (e: PointerEvent) => {
    const child = dialog.firstElementChild;
    const rect = (child ?? dialog).getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  const onPointerDown = (e: PointerEvent) => {
    pressedOutside = isOutsideContent(e);
  };
  const onPointerUp = (e: PointerEvent) => {
    if (pressedOutside && isOutsideContent(e)) {
      onDismiss();
    }
    pressedOutside = false;
  };

  dialog.addEventListener("pointerdown", onPointerDown);
  dialog.addEventListener("pointerup", onPointerUp);

  return () => {
    dialog.removeEventListener("pointerdown", onPointerDown);
    dialog.removeEventListener("pointerup", onPointerUp);
  };
}
