import Button from "@/components/Button";
import RatesContextProvider, { useRates } from "@/contexts/RatesContext";
import StatsContextProvider, { useStats } from "@/contexts/StatsContext";
import React from "react";
import { Text, View } from "react-native";

function Index() {
  const [stats, setStats] = useStats();
  const [rates] = useRates();

  const add = (id: "doors" | "encounters" | "closes" | "refunds") => {
    setStats(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        value: prev[id].value + 1
      }
    }));
  };

  const reset = () => {
    setStats(prev => ({
      ...prev,
      doors: {
        ...prev.doors,
        value: 0
      },
      encounters: {
        ...prev.encounters,
        value: 0
      },
      closes: {
        ...prev.closes,
        value: 0
      },
      refunds: {
        ...prev.refunds,
        value: 0
      }
    }));
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {Object.entries(stats).map(([key, val]) => (
        <Text style={{ fontSize: 16 }} key={key}>{val.title}: {val.value}</Text>
      ))}
      {Object.entries(rates).map(([key, val]) => (
        <Text style={{ fontSize: 16 }} key={key}>{val.title}: {key == "refund_rate" || key == "encounter_rate" ? Math.round(val.value * 100) + "%" : Math.round(val.value)}</Text>
      ))}

      {Object.entries(stats).map(([key, val]) => {
        return (
          <Button style={{ marginTop: 16 }} key={key} text={val.btn_text} onPress={() => add(val.id)} />
        );
      })}
      <Button style={{ marginTop: 16 }} text="Zurücksetzen" onPress={reset} />
    </View>
  );
}

export default function AppProviders() {
  return (
    <StatsContextProvider>
      <RatesContextProvider>
        <Index />
      </RatesContextProvider>
    </StatsContextProvider>
  );
}
