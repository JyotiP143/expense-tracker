import { useContext, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddExpenseScreen({ navigation }: any) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const { addExpense } = useContext(ExpenseContext);

  const handleAdd = () => {
    if (!title || !amount) return;

    addExpense(title, Number(amount));
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TouchableOpacity
        onPress={handleAdd}
        style={{ backgroundColor: "black", padding: 12 }}
      >
        <Text style={{ color: "white" }}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}
