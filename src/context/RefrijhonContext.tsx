import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_FAQS,
  OFFICIAL_COMPANY_CONFIG,
} from '../data/refrijhonData';
import {
  BusinessConfig,
  FAQItem,
  ServiceId,
} from '../types/refrijhon';

const CONFIG_STORAGE_KEY = 'refrijhon_official_config_v3';
const FAQ_STORAGE_KEY = 'refrijhon_faqs_v3';

export interface PrefillRequestPayload {
  serviceId?: ServiceId;
  equipmentType?: string;
  btuCapacity?: string;
  neighborhood?: string;
  description?: string;
  sourceLabel?: string;
}

interface RefrijhonContextValue {
  config: BusinessConfig;
  updateConfig: (next: BusinessConfig) => void;
  resetConfig: () => void;
  faqs: FAQItem[];
  updateFaqs: (next: FAQItem[]) => void;
  resetFaqs: () => void;
  prefillData: PrefillRequestPayload | null;
  setPrefillData: (data: PrefillRequestPayload | null) => void;
}

const RefrijhonContext = createContext<RefrijhonContextValue | null>(null);

function loadStoredConfig(): BusinessConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return OFFICIAL_COMPANY_CONFIG;
    return { ...OFFICIAL_COMPANY_CONFIG, ...JSON.parse(raw) };
  } catch {
    return OFFICIAL_COMPANY_CONFIG;
  }
}

function loadStoredFaqs(): FAQItem[] {
  try {
    const raw = localStorage.getItem(FAQ_STORAGE_KEY);
    if (!raw) return DEFAULT_FAQS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_FAQS;
  } catch {
    return DEFAULT_FAQS;
  }
}

export function RefrijhonProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<BusinessConfig>(loadStoredConfig);
  const [faqs, setFaqs] = useState<FAQItem[]>(loadStoredFaqs);
  const [prefillData, setPrefillData] = useState<PrefillRequestPayload | null>(
    null
  );

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(FAQ_STORAGE_KEY, JSON.stringify(faqs));
    } catch {
      // Ignore storage quota errors
    }
  }, [faqs]);

  const updateConfig = (next: BusinessConfig) => setConfig(next);
  const resetConfig = () => setConfig(OFFICIAL_COMPANY_CONFIG);

  const updateFaqs = (next: FAQItem[]) => setFaqs(next);
  const resetFaqs = () => setFaqs(DEFAULT_FAQS);

  return (
    <RefrijhonContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        faqs,
        updateFaqs,
        resetFaqs,
        prefillData,
        setPrefillData,
      }}
    >
      {children}
    </RefrijhonContext.Provider>
  );
}

export function useRefrijhon(): RefrijhonContextValue {
  const ctx = useContext(RefrijhonContext);
  if (!ctx) {
    throw new Error('useRefrijhon must be used within RefrijhonProvider');
  }
  return ctx;
}
