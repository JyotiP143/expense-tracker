import { useContext } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { ExpenseContext } from "../context/ExpenseContext";

export default function HomeScreen({ navigation }: any) {
  const { expenses, deleteExpense } = useContext(ExpenseContext);

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Total: ₹{total}</Text>

      {expenses.length === 0 && <Text>No Expenses Added</Text>}

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => deleteExpense(item.id)}>
            <Text style={{ fontSize: 18 }}>
              {item.title} - ₹{item.amount}
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate("AddExpense")}
        style={{ backgroundColor: "black", padding: 12, marginTop: 20 }}
      >
        <Text style={{ color: "white" }}>Add Expense</Text>
      </TouchableOpacity>
    </View>
  );
}
