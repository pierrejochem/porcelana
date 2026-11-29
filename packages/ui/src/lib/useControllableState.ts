import { useCallback, useInsertionEffect, useRef, useState } from "react";

/** State that can be controlled (value + onChange) or uncontrolled (defaultValue). */
export function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void
): [T, (next: T) => void] {
  const [internal, setInternal] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : internal;
  const onChangeRef = useRef(onChange);
  // Keep the latest onChange without writing the ref during render.
  useInsertionEffect(() => {
    onChangeRef.current = onChange;
  });

  const set = useCallback(
    (next: T) => {
      if (!controlled) setInternal(next);
      onChangeRef.current?.(next);
    },
    [controlled]
  );
  return [current, set];
}
