import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useShoppingLists } from "../../context/shoppingListsContext";
import { useTheme } from "../../context/themeContext";

export default function EditListScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { updateList } = useShoppingLists();

  const { id: routeId, title: routeTitle } = useLocalSearchParams<{
    id: string | string[];
    title?: string | string[];
  }>();

  const id = Array.isArray(routeId) ? routeId[0] : routeId;
  const initialTitle = Array.isArray(routeTitle)
    ? routeTitle[0]
    : routeTitle;

  const [listName, setListName] = useState(initialTitle ?? "");

  const handleSave = () => {
    const trimmedName = listName.trim();

    if (!trimmedName) {
      Alert.alert("Missing list name", "Please enter a name for your list.");
      return;
    }

    if (!id) {
      Alert.alert("Error", "Shopping list could not be found.");
      return;
    }

    updateList(id, trimmedName);
    router.replace("/(tabs)/lists");
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Stack.Screen options={{ title: "Edit Shopping List" }} />

      <Text style={[styles.label, { color: colors.text }]}>
        List name
      </Text>

      <TextInput
        value={listName}
        onChangeText={setListName}
        placeholder="Enter list name"
        placeholderTextColor={colors.mutedText}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      />

      <Pressable
        onPress={handleSave}
        style={[
          styles.saveButton,
          { backgroundColor: colors.primary },
        ]}
      >
        <Text style={[styles.saveButtonText, { color: colors.onPrimary }]}>
          Save Changes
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
    marginBottom: 20,
  },
  saveButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
