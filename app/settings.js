import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useMission } from "../context/MissionContext";

export default function SettingsScreen() {
  const { missionData, toggleTheme } = useMission();

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Configurações</Text>
        <Text style={styles.text}>
          Esta tela demonstra o uso de estado global com Context API e persistência local com AsyncStorage.
        </Text>

        <Text style={styles.info}>Tema atual: {missionData.theme}</Text>

        <TouchableOpacity style={styles.button} onPress={toggleTheme}>
          <Text style={styles.buttonText}>Alternar tema salvo</Text>
        </TouchableOpacity>

        <Text style={styles.small}>
          Ao alterar as configurações, os dados são compartilhados entre telas e salvos localmente no aparelho.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050b14",
    padding: 20,
    justifyContent: "center"
  },
  box: {
    backgroundColor: "#0f172a",
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1e3a5f"
  },
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 12
  },
  text: {
    color: "#cbd5e1",
    lineHeight: 22
  },
  info: {
    color: "#7dd3fc",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 20
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 15,
    borderRadius: 14,
    alignItems: "center"
  },
  buttonText: {
    color: "#05111f",
    fontWeight: "bold",
    fontSize: 16
  },
  small: {
    color: "#94a3b8",
    marginTop: 16,
    fontSize: 13,
    lineHeight: 20
  }
});
