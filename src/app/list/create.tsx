
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import { useTheme } from "../../context/themeContext";
import { useShoppingLists } from "../../context/shoppingListsContext";

export default function CreateList() {
  const router = useRouter();
  const { colors } = useTheme();
  const [listName, setListName] = useState("");
  const { addList } = useShoppingLists();

  const handleCreateList = () => {
    const trimmedName = listName.trim();

    if (!trimmedName) {
      Alert.alert("Missing list name", "Please enter a name for your list.");
      return;
    }

    addList(trimmedName);
    router.replace("/(tabs)/lists");
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Create Shopping List
      </Text>

      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        Give your new shopping list a name.
      </Text>

      <Text style={[styles.label, { color: colors.text }]}>
        List name
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.card,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        placeholder="e.g. Weekly Groceries"
        placeholderTextColor={colors.mutedText}
        value={listName}
        onChangeText={setListName}
        maxLength={50}
        autoCapitalize="words"
      />

      <Pressable
        style={[styles.createButton, { backgroundColor: colors.primary }]}
        onPress={handleCreateList}
      >
        <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
          Create List
        </Text>
      </Pressable>

      <Pressable
        style={[styles.cancelButton, { borderColor: colors.border }]}
        onPress={() => router.back()}
      >
        <Text style={[styles.cancelText, { color: colors.text }]}>
          Cancel
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 24,
  },
  createButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  cancelButton: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
