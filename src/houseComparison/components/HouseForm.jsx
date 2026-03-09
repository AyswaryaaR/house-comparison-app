import { v4 } from "uuid";
const HouseForm = ({
  initialData,
  setCurrentHouse,
  currentHouse,
  addHouses,
  handleOnChange,
  editHouse,
  updateHouse,
  setEditHouse,
}) => {
  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!currentHouse.title || !currentHouse.size || !currentHouse.price) {
      return alert("Fill all the fields!");
    }
    if (editHouse) {
      updateHouse(currentHouse);
      setEditHouse(null);
    } else {
      addHouses({ ...currentHouse, id: v4() });
      console.log(currentHouse);
    }
    setCurrentHouse(initialData);
  };
  return (
    <>
      <form onSubmit={handleOnSubmit}>
        <input
          type="text"
          name="title"
          value={currentHouse.title}
          onChange={handleOnChange}
          placeholder="House address"
        />
        <input
          type="number"
          name="size"
          value={currentHouse.size}
          onChange={handleOnChange}
          placeholder="Size"
        />
        <input
          type="number"
          name="price"
          value={currentHouse.price}
          onChange={handleOnChange}
          placeholder="Price"
        />
        <button>{editHouse ? "Update" : "Add"}</button>
      </form>
    </>
  );
};
export default HouseForm;
