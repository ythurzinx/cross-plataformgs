import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const MissionContext = createContext();

const STORAGE_KEY = "@mission_control_data";

const initialData = {
  missionName: "Orion X",
  operator: "Arthur Alencar",
  temperature: 24,
  energy: 87,
  communication: 92,
  orbitalStability: 95,
  sensors: "Ativos",
  theme: "dark",
  lastObservation: "Todos os sistemas operacionais estão ativos."
};

export function MissionProvider({ children }) {
  const [missionData, setMissionData] = useState(initialData);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    loadMissionData();
  }, []);

  useEffect(() => {
    saveMissionData();
    generateAlerts(missionData);
  }, [missionData]);

  async function loadMissionData() {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedData) {
        setMissionData(JSON.parse(storedData));
      }
    } catch (error) {
      console.log("Erro ao carregar dados:", error);
    }
  }

  async function saveMissionData() {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(missionData));
    } catch (error) {
      console.log("Erro ao salvar dados:", error);
    }
  }

  function generateAlerts(data) {
    const newAlerts = [];

    if (data.temperature > 35) {
      newAlerts.push("Temperatura crítica detectada.");
    }

    if (data.energy < 30) {
      newAlerts.push("Nível de energia abaixo do limite seguro.");
    }

    if (data.communication < 50) {
      newAlerts.push("Comunicação instável com a base terrestre.");
    }

    if (data.orbitalStability < 60) {
      newAlerts.push("Estabilidade orbital em nível de atenção.");
    }

    if (newAlerts.length === 0) {
      newAlerts.push("Nenhum alerta crítico no momento.");
    }

    setAlerts(newAlerts);
  }

  function updateMissionData(newData) {
    setMissionData((current) => ({
      ...current,
      ...newData
    }));
  }

  function simulateNewReadings() {
    const newTemperature = Math.floor(Math.random() * 25) + 18;
    const newEnergy = Math.floor(Math.random() * 80) + 15;
    const newCommunication = Math.floor(Math.random() * 80) + 20;
    const newOrbitalStability = Math.floor(Math.random() * 70) + 30;

    updateMissionData({
      temperature: newTemperature,
      energy: newEnergy,
      communication: newCommunication,
      orbitalStability: newOrbitalStability,
      sensors: newTemperature > 35 ? "Verificação necessária" : "Ativos"
    });
  }

  function toggleTheme() {
    updateMissionData({
      theme: missionData.theme === "dark" ? "light" : "dark"
    });
  }

  return (
    <MissionContext.Provider
      value={{
        missionData,
        alerts,
        updateMissionData,
        simulateNewReadings,
        toggleTheme
      }}
    >
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  return useContext(MissionContext);
}
