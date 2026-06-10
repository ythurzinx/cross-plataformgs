import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import DataCard from "../components/DataCard";
import { useMission } from "../context/MissionContext";

export default function HomeScreen() {
  const { missionData, alerts, simulateNewReadings } = useMission();

  const isCritical = alerts.some((alert) => alert !== "Nenhum alerta crítico no momento.");

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar style="light" />

      <View style={styles.hero}>
        <Text style={styles.label}>Central Espacial</Text>
        <Text style={styles.title}>Mission Control {missionData.missionName}</Text>
        <Text style={styles.subtitle}>
          Painel mobile para monitoramento de sensores, energia, comunicação e estabilidade orbital.
        </Text>
      </View>

      <View style={styles.dashboard}>
        <DataCard title="Temperatura" value={`${missionData.temperature}°C`} detail="Sensor térmico" />
        <DataCard title="Energia" value={`${missionData.energy}%`} detail="Bateria da nave" />
        <DataCard title="Comunicação" value={`${missionData.communication}%`} detail="Sinal com a base" />
        <DataCard title="Órbita" value={`${missionData.orbitalStability}%`} detail="Estabilidade orbital" />
      </View>

      <View style={[styles.alertBox, isCritical && styles.alertCritical]}>
        <Text style={styles.sectionTitle}>Alertas automáticos</Text>
        {alerts.map((alert, index) => (
          <Text key={index} style={styles.alertText}>• {alert}</Text>
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.sectionTitle}>Dados da missão</Text>
        <Text style={styles.infoText}>Operador: {missionData.operator}</Text>
        <Text style={styles.infoText}>Sensores: {missionData.sensors}</Text>
        <Text style={styles.infoText}>Observação: {missionData.lastObservation}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={simulateNewReadings}>
        <Text style={styles.buttonText}>Simular nova leitura</Text>
      </TouchableOpacity>

      <View style={styles.links}>
        <Link href="/mission" style={styles.link}>Atualizar dados da missão</Link>
        <Link href="/settings" style={styles.link}>Configurações</Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050b14"
  },
  content: {
    padding: 20
  },
  hero: {
    backgroundColor: "#081b33",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#1f4f7a"
  },
  label: {
    color: "#7dd3fc",
    fontWeight: "bold",
    marginBottom: 8
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold"
  },
  subtitle: {
    color: "#cbd5e1",
    marginTop: 10,
    lineHeight: 22
  },
  dashboard: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },
  alertBox: {
    backgroundColor: "#10233d",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#24496f",
    marginTop: 8
  },
  alertCritical: {
    borderColor: "#f97316"
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },
  alertText: {
    color: "#f8fafc",
    marginBottom: 6
  },
  infoBox: {
    backgroundColor: "#0f172a",
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: "#1e3a5f"
  },
  infoText: {
    color: "#dbeafe",
    marginBottom: 6
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 18
  },
  buttonText: {
    color: "#05111f",
    fontWeight: "bold",
    fontSize: 16
  },
  links: {
    marginTop: 18,
    gap: 12
  },
  link: {
    color: "#7dd3fc",
    fontSize: 16,
    textAlign: "center"
  }
});
