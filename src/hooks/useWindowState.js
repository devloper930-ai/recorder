import { useCallback, useEffect, useState } from 'react';
import {
  closeWindow,
  getWindowState,
  isDesktopRuntime,
  minimizeWindow,
  subscribeWindowMaximize,
  toggleMaximizeWindow,
} from '../utils/desktopBridge.js';

export function useWindowState() {
  const [isMaximized, setIsMaximized] = useState(false);
  const desktopAvailable = isDesktopRuntime();

  useEffect(() => {
    let mounted = true;

    getWindowState()
      .then((state) => {
        if (mounted && state && typeof state.isMaximized === 'boolean') {
          setIsMaximized(state.isMaximized);
        }
      })
      .catch(() => {});

    const unsubscribe = subscribeWindowMaximize((nextMaximized) => {
      if (mounted) {
        setIsMaximized(nextMaximized);
      }
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const handleMinimize = useCallback(() => {
    minimizeWindow();
  }, []);

  const handleToggleMaximize = useCallback(async () => {
    const result = await toggleMaximizeWindow();
    if (result && typeof result.isMaximized === 'boolean') {
      setIsMaximized(result.isMaximized);
    }
  }, []);

  const handleClose = useCallback(() => {
    closeWindow();
  }, []);

  return {
    desktopAvailable,
    isMaximized,
    minimize: handleMinimize,
    toggleMaximize: handleToggleMaximize,
    close: handleClose,
  };
}
