import { Button, MyLink } from "@/components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Index() {
  const router = useRouter();

  const addClose = async () => {
    const closes = await AsyncStorage.getItem("closes");
    await AsyncStorage.setItem("closes", (parseInt(closes ?? "0", 10) + 1).toString());
    router.navigate("/general-stats");
  };

  const addRefund = async () => {
    const refunds = await AsyncStorage.getItem("refunds");
    await AsyncStorage.setItem("refunds", (parseInt(refunds ?? "0", 10) + 1).toString());
    router.navigate("/general-stats");
  };

  const clear = async () => {
    AsyncStorage.clear();
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.navContainer}>
        <MyLink href="/last-session">Letzte Session</MyLink>
        <MyLink href="/general-stats">Allgemeine Stats</MyLink>
        <Button onPress={addClose}>Abschluss hinzufügen</Button>
        <Button onPress={addRefund}>Storno hinzufügen</Button>
        <Button onPress={clear}>Alles löschen</Button>
        <MyLink href="/current-session">Los!</MyLink>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16
  },
  navContainer: {
    width: "100%",
    alignItems: "stretch",
    gap: 16
  }
});
