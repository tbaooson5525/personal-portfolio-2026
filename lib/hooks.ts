import { useCallback, useEffect, useState } from "react";

export function useMediaQuery(query: string) {
  const [value, setValue] = useState(false);

  useEffect(() => {
    function onChange(event: MediaQueryListEvent) {
      setValue(event.matches);
    }

    const result = matchMedia(query);
    result.addEventListener("change", onChange);
    setValue(result.matches);

    return () => result.removeEventListener("change", onChange);
  }, [query]);

  return value;
}

export function useLightbox(total: number) {
  const [state, setState] = useState({ open: false, index: 0 });

  const openAt = useCallback(
    (index: number) => setState({ open: true, index }),
    [],
  );
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const prev = useCallback(
    () => setState((s) => ({ ...s, index: (s.index - 1 + total) % total })),
    [total],
  );
  const next = useCallback(
    () => setState((s) => ({ ...s, index: (s.index + 1) % total })),
    [total],
  );

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e: KeyboardEvent) =>
      (
        ({ Escape: close, ArrowLeft: prev, ArrowRight: next }) as Record<
          string,
          () => void
        >
      )[e.key]?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.open, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = state.open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [state.open]);

  return { isOpen: state.open, index: state.index, openAt, close, prev, next };
}
