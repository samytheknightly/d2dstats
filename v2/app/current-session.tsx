import { Button } from "@/components/Button";
import { Session } from "@/types/Session";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { KeyValuePair } from "@react-native-async-storage/async-storage/lib/typescript/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

interface State {
  doors: {
    current: number,
    lastNineAvg: number;
    ranking: number;
  },
  encounters: {
    current: number,
    lastNineAvg: number;
    ranking: number;
  },
  closes: {
    current: number,
    lastNineAvg: number;
    ranking: number;
  },
  duration: {
    pauses: Array<{ start: Date, end: Date; }>,
    current: number;
    lastNineAvg: number;
    ranking: number;
  };
}

export default function CurrentSession() {
  const router = useRouter();

  const start = Date.now();

  const [pastPerformance, setPastPerformance] = useState<Session[]>([]);

  const getPastPerformance = async (): Promise<Session[]> => {
    const lastSessionId = await AsyncStorage.getItem("lastSessionId");

    const getLastNineSessionIdsFromLastSessionId = (): Array<string> => {
      const lastSessionIdInt: number = parseInt(lastSessionId ?? "0", 10);
      let lastSessionIdsInt: Array<number> = [];
      for (let i: number = 0; i < 9; i++) {
        if (lastSessionIdInt - i === 0) break;
        lastSessionIdsInt.push(lastSessionIdInt - i);
      }

      let lastSessionIdsString: Array<string> = lastSessionIdsInt.map(x => x.toString());
      return lastSessionIdsString;
    };

    const pastPerformanceData: readonly KeyValuePair[] = await AsyncStorage.multiGet(getLastNineSessionIdsFromLastSessionId());
    return pastPerformanceData.map(([, val]) => JSON.parse(val ?? "[]"));
  };

  useEffect(() => {
    (async () => {
      const pastPerformanceData = await getPastPerformance();
      setPastPerformance(pastPerformanceData);
    })();
  }, []);

  const getRanking = (s: "doors" | "encounters" | "closes" | "duration"): number => {
    return [state[s].current, ...pastPerformance.map((x): number => x[s])].sort((a, b) => b - a).indexOf(state[s].current) + 1;
  };

  const [state, setState] = useState<State>({
    doors: {
      current: 0,
      lastNineAvg: 0,
      ranking: 10
    },
    encounters: {
      current: 0,
      lastNineAvg: 0,
      ranking: 10
    },
    closes: {
      current: 0,
      lastNineAvg: 0,
      ranking: 10
    },
    duration: {
      pauses: [],
      current: 0,
      lastNineAvg: 0,
      ranking: 10
    }
  });

  useEffect(() => {
    console.log(start);
    const interval = setInterval(() => setState(prev => ({
      ...prev,
      duration: {
        ...prev.duration,
        current: Date.now() - start
      }
    })), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setState(prev => ({
      ...prev,
      doors: {
        ...prev.doors,
        lastNineAvg: pastPerformance.reduce((agg, curr) => agg + curr["doors"], 0),
      },
      encounters: {
        ...prev.encounters,
        lastNineAvg: pastPerformance.reduce((agg, curr) => agg + curr["encounters"], 0),
      },
      closes: {
        ...prev.closes,
        lastNineAvg: pastPerformance.reduce((agg, curr) => agg + curr["closes"], 0),
      },
      duration: {
        ...prev.duration,
        lastNineAvg: pastPerformance.reduce((agg, curr) => agg + curr["duration"], 0),
      }
    }));
  }, [pastPerformance]);

  const [pauseStartedAt, setPauseStartedAt] = useState<number>(0);

  const add = (x: "doors" | "encounters" | "closes" | "pauses") => {
    if (x !== "pauses") {
      setState(prev => ({
        ...prev,
        [x]: {
          ...prev[x],
          current: prev[x].current + 1,
          ranking: getRanking(x)
        }
      }));
    } else {
      setPauseStartedAt(0);
      setState(prev => ({
        ...prev,
        duration: {
          ...prev.duration,
          pauses: [...prev.duration.pauses, { start: new Date(pauseStartedAt), end: new Date() }]
        }
      }));
    }
  };

  const checkout = async () => {
    const lastSessionId = await AsyncStorage.getItem("lastSessionId");
    await AsyncStorage.setItem("lastSessionId", (parseInt(lastSessionId ?? "0", 10) + 1).toString());
    await AsyncStorage.setItem((parseInt(lastSessionId ?? "0", 10) + 1).toString(), JSON.stringify({
      date: new Date(),
      duration: state.duration.current,
      start,
      end: Date.now(),
      doors: state.doors.current,
      encounters: state.encounters.current,
      closes: state.closes.current,
      pauses: state.duration.pauses
    }));

    router.navigate("/");
  };

  /**
   * 1. Create Session object
   * 2. Display doors, encounters, closes, and duration in table like this:
   *    current session | 9 session avg. | 10 session ranking
   */

  return (
    <View style={styles.container}>
      <View style={styles.tableContainer}>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.firstRowCell, styles.firstCellInRow]}></Text>
          <Text style={[styles.cell, styles.firstRowCell]}>Current</Text>
          <Text style={[styles.cell, styles.firstRowCell]}>9AVG</Text>
          <Text style={[styles.cell, styles.firstRowCell, styles.rankingCell]}>10#</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.firstCellInRow]}>Türen</Text>
          <Text style={styles.cell}>{state.doors.current}</Text>
          <Text style={styles.cell}>{state.doors.lastNineAvg}</Text>
          <Text style={[styles.cell, styles.rankingCell]}>{state.doors.ranking}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.firstCellInRow]}>Antreffer</Text>
          <Text style={styles.cell}>{state.encounters.current}</Text>
          <Text style={styles.cell}>{state.encounters.lastNineAvg}</Text>
          <Text style={[styles.cell, styles.rankingCell]}>{state.encounters.ranking}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.firstCellInRow]}>Abschlüsse</Text>
          <Text style={styles.cell}>{state.closes.current}</Text>
          <Text style={styles.cell}>{state.closes.lastNineAvg}</Text>
          <Text style={[styles.cell, styles.rankingCell]}>{state.closes.ranking}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.cell, styles.firstCellInRow]}>Dauer</Text>
          <Text style={styles.cell}>{`${new Date(state.duration.current).getUTCHours()}h${new Date(state.duration.current).getUTCMinutes().toString().padStart(2, '0')}min`}</Text>
          <Text style={styles.cell}>{`${new Date(state.duration.lastNineAvg).getUTCHours()}h${new Date(state.duration.lastNineAvg).getUTCMinutes().toString().padStart(2, '0')}min`}</Text>
          <Text style={[styles.cell, styles.rankingCell]}>{state.duration.ranking}</Text>
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        {pauseStartedAt ? <Text>Momentane Pause: {Date.now() - pauseStartedAt}</Text> : <>
          <Button onPress={() => add("doors")}>Geklingelt</Button>
          <Button onPress={() => add("encounters")}>Angetroffen</Button>
          <Button onPress={() => add("closes")}>Abgeschlossen</Button>
          <Button onPress={checkout}>Check out</Button>
        </>}
        <Button onPress={() => pauseStartedAt ? add("pauses") : setPauseStartedAt(Date.now())}>Pause {pauseStartedAt ? "beenden" : "starten"}</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    justifyContent: "center",
    flex: 1
  },
  tableContainer: {},
  row: {
    flexDirection: "row",
    width: "100%"
  },
  firstRowCell: {
    fontWeight: 700,
    borderTopWidth: 0
  },
  cell: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    textAlign: "center",
    paddingInline: 4,
    paddingBlock: 8,
    borderLeftColor: "black",
    borderLeftWidth: 1,
    borderTopColor: "black",
    borderTopWidth: 1,
    fontSize: 18
  },
  firstCellInRow: {
    textAlign: "left",
    borderLeftWidth: 0,
    fontWeight: 600,
    flexGrow: 1.5,
  },
  rankingCell: {
    flexGrow: .5
  },
  buttonsContainer: {
    marginTop: 42,
    gap: 8
  }
});
