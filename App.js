import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, View } from "react-native";
import { StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "./src/contextos/AuthContext";
import Login from "./src/telas/Login";
import Tarefas from "./src/telas/Tarefas";

function Telas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  return logado ? <Tarefas /> : <Login />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Telas />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
  // <View style={styles.container}>
  //   <Text style={styles.logo}>TaskFlow</Text>
  //   <Text style={styles.subtitulo}>Suas tarefas no bolso</Text>

  //   <View style={styles.card}>
  //     <Text style={styles.cardTitulo}>Dia 1 concluído</Text>
  //     <Text style={styles.cardTexto}>O app está rodando no meu celular!</Text>
  //   </View>

  //   {/* <View style={styles.card2}>
  //     <Text style={styles.cardTitulo2}>Desafio 1</Text>
  //     <Text style={styles.cardTexto2}>Desafio completo!</Text>
  //   </View> */}
  //   <StatusBar style="auto" />
  // </View>
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  // container: {
  //   flex: 1,
  //   backgroundColor: "#F8FAFC",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   padding: 24,
  // },
  // logo: {
  //   fontSize: 36,
  //   fontWeight: "bold",
  //   color: "#1B5E9A",
  // },
  // subtitulo: {
  //   fontSize: 16,
  //   color: "#64748B",
  //   marginBottom: 32,
  // },
  // card: {
  //   width: "100%",
  //   backgroundColor: "#FFFFFF",
  //   borderRadius: 12,
  //   padding: 20,
  //   borderWidth: 1,
  //   borderColor: "#E2E8F0",
  // },

  // cardTitulo: {
  //   fontSize: 18,
  //   fontWeight: "bold",
  //   color: "#1E293B",
  //   marginBottom: 4,
  // },

  // cardTexto: {
  //   fontSize: 15,
  //   color: "#475569",
  // },
  // //   card2: {
  // //   marginTop: 20,
  // //   width: "100%",
  // //   backgroundColor: "#b6d0ff",
  // //   borderRadius: 12,
  // //   padding: 20,
  // //   borderWidth: 1,
  // //   borderColor: "#E2E8F0",
  // // },

  // // cardTitulo2: {
  // //   fontSize: 18,
  // //   fontWeight: "bold",
  // //   color: "#ffffff",
  // //   marginBottom: 4,
  // // },

  // // cardTexto2: {
  // //   fontSize: 15,
  // //   color: "#475569",
  // // },
});
