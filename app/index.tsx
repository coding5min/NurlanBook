import { router } from "expo-router";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.cardTitle}>мой профиль</Text>
        <Text style={styles.arrow}>v</Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>Н</Text>
        </View>

        <Text style={styles.profileText}>имя: Нурлан</Text>
        <Text style={styles.profileText}>статус: всегда онлайн</Text>
        <Text style={styles.profileText}>друзей найдено: 0</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.82}
        onPress={() => router.push("/search")}
      >
        <Text style={styles.buttonText}>искать людей</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
    padding: 20,
    backgroundColor: "#22c55e",
  },
  profileCard: {
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    gap: 8,
    padding: 20,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: "#14532d",
    backgroundColor: "#f8fafc",
  },
  cardTitle: {
    color: "#0f172a",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },
  arrow: {
    color: "#16a34a",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
    backgroundColor: "#bbf7d0",
    borderWidth: 3,
    borderColor: "#16a34a",
  },
  avatarText: {
    color: "#14532d",
    fontSize: 34,
    fontWeight: "900",
  },
  profileText: {
    width: "100%",
    color: "#0f172a",
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
  button: {
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#052e16",
    backgroundColor: "#0f172a",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
  },
});
