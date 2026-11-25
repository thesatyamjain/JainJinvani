import { useState, useEffect, useCallback } from 'react';
import { getSettings, updateSettings } from '../lib/storage';
import type { JainTradition, UserSettings } from '../types';
import { triggerHaptic } from '../utils/pwaManager';

/**
 * Shared reactive hook to read & switch the active Jain tradition ('digambar' | 'shwetambar').
 * Syncs automatically across all mounted pages and components via 'jain_settings_updated'.
 */
export function useTradition() {
  const [tradition, setTraditionState] = useState<JainTradition>(
    () => getSettings().tradition || 'digambar'
  );

  useEffect(() => {
    const onSettingsUpdated = (e: Event) => {
      const detail = (e as CustomEvent<UserSettings>).detail;
      if (detail?.tradition) {
        setTraditionState(detail.tradition);
      } else {
        setTraditionState(getSettings().tradition || 'digambar');
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'jain_settings') {
        setTraditionState(getSettings().tradition || 'digambar');
      }
    };
    window.addEventListener('jain_settings_updated', onSettingsUpdated);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('jain_settings_updated', onSettingsUpdated);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setTradition = useCallback((next: JainTradition) => {
    triggerHaptic('light');
    setTraditionState(next);
    updateSettings({ tradition: next });
  }, []);

  return { tradition, setTradition } as const;
}
