import "../styles/expMgt.css";
const ExpenseForm = ({
  expense,
  handleChange,
  handleSubmit,
  editExpense,
  handleCancel,
}) => {
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          name="item"
          value={expense.item}
          onChange={handleChange}
          placeholder="Item"
          className="input"
        />
        <input
          name="amount"
          value={expense.amount}
          onChange={handleChange}
          placeholder="Amount"
          className="input"
        />
        <input
          name="timeStamp"
          value={expense.timeStamp}
          onChange={handleChange}
          placeholder="Time Stamp"
          className="input"
        />
        {editExpense && (
          <button onClick={() => handleCancel}>Cancel Edit</button>
        )}
        <button>{editExpense ? "Update" : "Add"}</button>
      </form>
    </>
  );
};
export default ExpenseForm;
