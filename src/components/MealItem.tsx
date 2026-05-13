import { deleteMeal } from "@/storage/Handler";
import { colors } from "@/styles/global";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type MealItemProps = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  onOperation: () => void;
};

export default function MealItem({
  id,
  name,
  calories,
  protein,
  carbs,
  fat,
  onOperation,
}: MealItemProps) {
  const handleOnPress = () => {
    Alert.alert(
      "Update or Delete Meal",
      `Are you deleting or updating "${name}"?`,
      [
        { text: "Update", style: "default" },
        {
          text: "Delete",
          style: "destructive",
          onPress: handleDelete,
        },
      ],
    );
  };

  const handleDelete = () => {
    Alert.alert("Delete Meal", `Are you sure you want to delete "${name}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteMeal(id);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onOperation();
        },
      },
    ]);
  };

  const handleUpdate = () => {
    Alert.alert("Update Meal", `Are you sure you want to update "${name}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Update",
        style: "default",
        onPress: async () => {
          // await deleteMeal(id);
          //update
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onOperation();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.macros}>
          {calories} cal • {protein}g P • {carbs}g C • {fat}g F
        </Text>
      </View>
      <TouchableOpacity onPress={handleOnPress}>
        <Ionicons name="ellipsis-vertical" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  macros: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
