import React, { createContext, useContext, useEffect, useState } from "react";
import { useStats } from "./StatsContext";

interface RatesType {
  doors_to_close: {
    title: string,
    value: number;
  },
  encounter_rate: {
    title: string,
    value: number;
  },
  encounters_to_close: {
    title: string,
    value: number;
  },
  refund_rate: {
    title: string,
    value: number;
  };
}

const initialRates: RatesType = {
  doors_to_close: { title: "Geklingelt pro Abschluss", value: 0 },
  encounter_rate: { title: "Antrefferquote", value: 0 },
  encounters_to_close: { title: "Angetroffen pro Abschluss", value: 0 },
  refund_rate: { title: "Widerrufsquote", value: 0 }
};

type RatesContextType = [
  rates: RatesType,
  setRates: React.Dispatch<React.SetStateAction<RatesType>>
];

const defaultValue: RatesContextType = [initialRates, () => { }];

const RatesContext = createContext<RatesContextType>(defaultValue);

const RatesContextProvider = ({ children }: { children: React.ReactNode; }): React.ReactNode => {
  const [rates, setRates] = useState(initialRates);

  return (
    <RatesContext.Provider value={[rates, setRates]}>{children}</RatesContext.Provider>
  );
};

const useRates = (): RatesContextType => {
  const [stats] = useStats();
  const [rates, setRates] = useContext(RatesContext);

  const updateRates = () => {
    setRates(prev => ({
      ...prev,
      doors_to_close: {
        ...prev.doors_to_close,
        value: stats.closes.value ? stats.doors.value / stats.closes.value : 0
      },
      encounter_rate: {
        ...prev.encounter_rate,
        value: stats.doors.value ? stats.encounters.value / stats.doors.value : 0
      },
      encounters_to_close: {
        ...prev.encounters_to_close,
        value: stats.closes.value ? stats.encounters.value / stats.closes.value : 0
      },
      refund_rate: {
        ...prev.refund_rate,
        value: stats.closes.value ? stats.refunds.value / stats.closes.value : 0
      }
    }));
  };

  useEffect(() => {
    updateRates();
  }, [stats]);

  return [rates, setRates];
};

export default RatesContextProvider;
export { RatesContext, RatesContextType, RatesType, useRates };

