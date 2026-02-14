import React, { createContext, useState } from "react";

type Expense = {
  id: string;
  title: string;
  amount: number;
};

type ExpenseContextType = {
  expenses: Expense[];
  addExpense: (title: string, amount: number) => void;
  deleteExpense: (id: string) => void;
};

export const ExpenseContext = createContext<ExpenseContextType>(
  {} as ExpenseContextType,
);

export const ExpenseProvider = ({ children }: any) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (title: string, amount: number) => {
    setExpenses([...expenses, { id: Date.now().toString(), title, amount }]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
};
