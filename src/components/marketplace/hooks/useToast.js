import { useCallback, useEffect, useRef, useState } from 'react';

export function useToast(durationMs = 2800) {
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  const showToast = useCallback(
    (message) => {
      setToast(message);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setToast(''), durationMs);
    },
    [durationMs],
  );

  useEffect(
    () => () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  return { toast, showToast };
}
