const ExpenseList = ({ expenses, onEditExpense, onDelete, totalExp }) => {
  return (
    <>
      {expenses &&
        expenses.map((exp) => (
          <ul key={exp.id}>
            <li>
              Title: {exp.item} <br />
              Amount: {exp.amount} <br />
              Time: {exp.timeStamp} <br />
              <button onClick={() => onEditExpense(exp)}>Edit</button>
              <button onClick={() => onDelete(exp.id)}>Delete</button>
            </li>
          </ul>
        ))}
      <b>Total:</b> {totalExp !== 0 && totalExp.toFixed(2)}
    </>
  );
};
export default ExpenseList;
