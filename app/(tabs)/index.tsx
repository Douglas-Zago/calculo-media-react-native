import React, { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [nota3, setNota3] = useState("");

  const [mediaFinal, setMediaFinal] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const calcularMedia = () => {
    const n1 = parseFloat(nota1.replace(",", "."));
    const n2 = parseFloat(nota2.replace(",", "."));
    const n3 = parseFloat(nota3.replace(",", "."));

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      alert("Por favor, preencha todas as notas corretamente.");
      return;
    }

    const media = (n1 + n2 + n3) / 3;

    setMediaFinal(media.toFixed(1));

    if (media >= 6) {
      setStatus("Aprovado");
    } else {
      setStatus("Reprovado");
    }

    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cálculo de Média</Text>

      <TextInput
        style={styles.input}
        placeholder="Nota 1"
        keyboardType="numeric"
        value={nota1}
        onChangeText={setNota1}
      />
      <TextInput
        style={styles.input}
        placeholder="Nota 2"
        keyboardType="numeric"
        value={nota2}
        onChangeText={setNota2}
      />
      <TextInput
        style={styles.input}
        placeholder="Nota 3"
        keyboardType="numeric"
        value={nota3}
        onChangeText={setNota3}
      />

      <TouchableOpacity style={styles.botao} onPress={calcularMedia}>
        <Text style={styles.textoBotao}>Calcular</Text>
      </TouchableOpacity>

      {mediaFinal !== null && (
        <View style={styles.areaResultado}>
          <Text style={styles.textoResultado}>Sua média: {mediaFinal}</Text>
          <Text
            style={[
              styles.textoStatus,
              status === "Aprovado" ? styles.corAprovado : styles.corReprovado,
            ]}
          >
            {status}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 30, color: "#333" },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  botao: {
    width: "100%",
    height: 50,
    backgroundColor: "#007BFF",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  textoBotao: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  areaResultado: {
    marginTop: 30,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textoResultado: { fontSize: 18, marginBottom: 10, color: "#333" },
  textoStatus: { fontSize: 22, fontWeight: "bold" },
  corAprovado: { color: "#28a745" },
  corReprovado: { color: "#dc3545" },
});
