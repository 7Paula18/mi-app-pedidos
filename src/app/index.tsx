import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

export default function Index() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.titulo}>Mi App de Pedidos</ThemedText>
      <ThemedView style={styles.card}>
        <ThemedText style={styles.nombreProducto}>Hamburguesa</ThemedText>
        <ThemedText style={styles.precio}>$ 18000 COP</ThemedText>
        <ThemedView style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(Math.max(0, cantidad - 1))}
          >
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </TouchableOpacity>
          <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>

      {/* Resumen del pedido (Paso 2.3) */}
      <ThemedView style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {cantidad * 18000} COP</ThemedText>
      </ThemedView>
    </ThemedView>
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
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#286ff5" },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    shadowColor: "#911919",
    shadowOpacity: 0.1,
    elevation: 3,
  },
  nombreProducto: { fontSize: 18, color: "#666", fontWeight: "600", marginBottom: 5 },
  precio: { fontSize: 16, color: "#666", marginBottom: 15 },
  controles: { flexDirection: "row", alignItems: "center", gap: 15 },
  boton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  cantidadTexto: { fontSize: 18, fontWeight: "bold", marginHorizontal: 10 },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: "100%",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#2e7d32",
  },
});