import { StyleSheet, Text, View } from "react-native";

type ProfileHeaderProps = {
  name: string;
  initials: string;
  textColor: string;
};

export default function ProfileHeader({
  name,
  initials,
  textColor,
}: ProfileHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>My Profile</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>

      <Text style={[styles.name, { color: textColor }]}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#4A90E2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
});
