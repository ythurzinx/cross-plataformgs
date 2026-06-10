import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useMission } from "../context/MissionContext";

export default function MissionScreen() {
  const { missionData, updateMissionData } = useMission();

  const [missionName, setMissionName] = useState(missionData.missionName);
  const [operator, setOperator] = useState(missionData.operator);
  const [energy, setEnergy] = useState(String(missionData.energy));
  const [communication, setCommunication] = useState(String(missionData.communication));
  const [observation, setObservation] = useState(missionData.lastObservation);

  function validateAndSave() {
    if (!missionName.trim() || !operator.trim() || !energy.trim() || !communication.trim()) {
      Alert.alert("Atenção", "Preencha todos os campos obrigatórios.");
      return;
    }

    const energyNumber = Number(energy);
    const communicationNumber = Number(communication);

    if (isNaN(energyNumber) || energyNumber < 0 || energyNumber > 100) {
      Alert.alert("Erro", "O nível de energia deve ser um número entre 0 e 100.");
      return;
    }

    if (isNaN(communicationNumber) || communicationNumber < 0 || communicationNumber > 100) {
      Alert.alert("Erro", "A comunicação deve ser um número entre 0 e 100.");
      return;
    }

    updateMissionData({
      missionName,
      operator,
      energy: energyNumber,
      communication: communicationNumber,
      lastObservation: observation || "Sem observações registradas."
    });

    Alert.alert("Sucesso", "Dados da missão atualizados e salvos localmente.");
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Atualização da Missão</Text>
      <Text style={styles.subtitle}>
        Formulário com validação para atualizar informações operacionais da missão.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nome da missão *</Text>
        <TextInput
          style={styles.input}
          value={missionName}
          onChangeText={setMissionName}
          placeholder="Ex: Orion X"
          placeholderTextColor="#64748b"
        />

        <Text style={styles.label}>Operador responsável *</Text>
        <TextInput
          style={styles.input}
          value={operator}
          onChangeText={setOperator}
          placeholder="Nome do operador"
          placeholderTextColor="#64748b"
        />

        <Text style={styles.label}>Energia da nave 0 a 100 *</Text>
        <TextInput
          style={styles.input}
          value={energy}
          onChangeText={setEnergy}
          keyboardType="numeric"
          placeholder="Ex: 87"
          placeholderTextColor="#64748b"
        />

        <Text style={styles.label}>Comunicação 0 a 100 *</Text>
        <TextInput
          style={styles.input}
          value={communication}
          onChangeText={setCommunication}
          keyboardType="numeric"
          placeholder="Ex: 92"
          placeholderTextColor="#64748b"
        />

        <Text style={styles.label}>Observação operacional</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={observation}
          onChangeText={setObservation}
          placeholder="Descreva a situação da missão"
          placeholderTextColor="#64748b"
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={validateAndSave}>
          <Text style={styles.buttonText}>Salvar dados</Text>
        </TouchableOpacity>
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
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold"
  },
  subtitle: {
    color: "#cbd5e1",
    marginTop: 8,
    marginBottom: 20
  },
  form: {
    backgroundColor: "#0f172a",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#1e3a5f"
  },
  label: {
    color: "#dbeafe",
    fontWeight: "bold",
    marginBottom: 6,
    marginTop: 10
  },
  input: {
    backgroundColor: "#08111f",
    borderWidth: 1,
    borderColor: "#24496f",
    color: "#ffffff",
    borderRadius: 12,
    padding: 14
  },
  textArea: {
    height: 100,
    textAlignVertical: "top"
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
  }
});
