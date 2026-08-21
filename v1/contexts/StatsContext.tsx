import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface StatsType {
  doors: {
    title: string,
    btn_text: string,
    id: string,
    value: number;
  },
  encounters: {
    title: string,
    btn_text: string,
    id: string,
    value: number;
  },
  closes: {
    title: string,
    btn_text: string,
    id: string,
    value: number;
  },
  refunds: {
    title: string,
    btn_text: string,
    id: string,
    value: number;
  };
}

const initialStats: StatsType = {
  doors: { title: "Male geklingelt", btn_text: "Klingeln", id: "doors", value: 0 },
  encounters: { title: "Angetroffen", btn_text: "Antreffen", id: "encounters", value: 0 },
  closes: { title: "Verkauft", btn_text: "Verkaufen", id: "closes", value: 0 },
  refunds: { title: "Storniert/Widerrufen", btn_text: "Widerrufen", id: "refunds", value: 0 }
};

type StatsContextType = [
  stats: StatsType,
  setStats: React.Dispatch<React.SetStateAction<StatsType>>
];

const defaultValue: StatsContextType = [initialStats, () => { }];

const StatsContext = createContext<StatsContextType>(defaultValue);

const StatsContextProvider = ({ children }: { children: React.ReactNode; }): React.ReactNode => {
  const [stats, setStats] = useState(initialStats);

  return (
    <StatsContext.Provider value={[stats, setStats]}>{children}</StatsContext.Provider>
  );
};

const useStats = (): StatsContextType => {
  const [stats, setStats] = useContext(StatsContext);

  useEffect(() => {
    const updateStorage = async () => {
      await AsyncStorage.setItem("doors", (stats.doors.value).toString());
      await AsyncStorage.setItem("encounters", (stats.encounters.value).toString());
      await AsyncStorage.setItem("closes", (stats.closes.value).toString());
      await AsyncStorage.setItem("refunds", (stats.refunds.value).toString());
    };

    if (Object.values(stats).reduce((agg: number, { value }: { value: number; }) => agg + value, 0)) {
      updateStorage();
    }
  }, [stats]);

  const initializeStats = async () => {
    const doors = await AsyncStorage.getItem("doors");
    const encounters = await AsyncStorage.getItem("encounters");
    const closes = await AsyncStorage.getItem("closes");
    const refunds = await AsyncStorage.getItem("refunds");

    setStats(prev => ({
      ...prev,
      doors: {
        ...prev.doors,
        value: parseInt(doors ?? "0", 10)
      },
      encounters: {
        ...prev.encounters,
        value: parseInt(encounters ?? "0", 10)
      },
      closes: {
        ...prev.closes,
        value: parseInt(closes ?? "0", 10)
      },
      refunds: {
        ...prev.refunds,
        value: parseInt(refunds ?? "0", 10)
      }
    }));
  };

  useEffect(() => {
    initializeStats();
  }, []);

  return [stats, setStats];
};

export default StatsContextProvider;
export { StatsContext, StatsContextType, useStats };

