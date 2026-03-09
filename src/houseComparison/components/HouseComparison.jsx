import { useState, useEffect } from "react";
import HouseForm from "./HouseForm";
import HouseList from "./HouseList";
const initialData = { id: "", title: "", price: "", size: "" };
const HouseComparison = () => {
  const [currentHouse, setCurrentHouse] = useState(initialData);
  const [editHouse, setEditHouse] = useState(null);
  const [houses, setHouses] = useState([]);
  useEffect(() => {
    if (editHouse) {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      setCurrentHouse(editHouse);
    } else {
      setCurrentHouse(initialData);
    }
  }, [editHouse]);
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setCurrentHouse((prev) => ({ ...prev, [name]: value }));
  };
  const addHouses = (newHouse) => {
    setHouses((prev) => [...prev, newHouse]);
  };
  const deleteHouse = (id) => {
    setHouses(houses.filter((home) => home.id !== id));
  };
  const editFunction = (house) => {
    setEditHouse(house);
    console.log(editHouse);
  };
  const updateHouse = (upd) => {
    setHouses((prev) =>
      prev.map((house) => (house.id === upd.id ? upd : house)),
    );
  };
  return (
    <>
      <h3>House Visits </h3>
      <HouseForm
        initialData={initialData}
        currentHouse={currentHouse}
        setCurrentHouse={setCurrentHouse}
        handleOnChange={handleOnChange}
        addHouses={addHouses}
        editHouse={editHouse}
        updateHouse={updateHouse}
        setEditHouse={setEditHouse}
      />
      <HouseList
        houses={houses}
        deleteHouse={deleteHouse}
        editHouse={editHouse}
        setEditHouse={setEditHouse}
        editFunction={editFunction}
      />
    </>
  );
};
export default HouseComparison;
