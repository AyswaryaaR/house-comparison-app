import { useEffect, useState } from "react";
import { v4 } from "uuid";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
const initialExpense = { id: "", item: "", amount: "", timeStamp: "" };
const ExpenseManagement = () => {
  const [expense, setExpense] = useState(initialExpense);
  const [expenses, setExpenses] = useState([]);
  const [editExpense, setEditExpense] = useState(null);
  useEffect(() => {
    if (editExpense) {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      setExpense(editExpense);
    } else {
      setExpense(initialExpense);
    }
  }, [editExpense]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense((prev) => ({ ...prev, [name]: value }));
  };
  const handleDelete = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };
  const handleCancel = () => {
    setEditExpense(null);
    setExpense(initialExpense);
  };
  const totalExpense = expenses.reduce(
    (prev, val) => prev + Number(val.amount),
    0,
  );
  console.log(totalExpense, typeof totalExpense);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!expense.item || !expense.amount || !expense.timeStamp) return;
    if (editExpense) {
      setExpenses((prev) =>
        prev.map((exp) =>
          exp.id === editExpense.id ? { ...expense, id: editExpense.id } : exp,
        ),
      );
      setEditExpense(null);
    } else {
      setExpenses((prev) => [...prev, { ...expense, id: v4() }]);
    }
    setExpense(initialExpense);
  };
  return (
    <>
      <ExpenseForm
        expense={expense}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editExpense={editExpense}
        handleCancel={handleCancel}
      />
      <ExpenseList
        expenses={expenses}
        onEditExpense={setEditExpense}
        onDelete={handleDelete}
        totalExp={totalExpense}
      />
    </>
  );
};
export default ExpenseManagement;
