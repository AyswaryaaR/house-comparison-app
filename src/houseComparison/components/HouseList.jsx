const HouseList = ({ houses, deleteHouse, editFunction }) => {
  return (
    <>
      {houses &&
        houses.map((house) => (
          <ul key={house.id}>
            <li>
              <b>Area:</b> {house.title}
              <br />
              <b>Size(m2):</b> {house.size}
              <br />
              <b>Price:</b> {house.price}
              <br />
              <button onClick={() => editFunction(house)}>Edit</button>
              <button onClick={() => deleteHouse(house.id)}>Delete</button>
            </li>
          </ul>
        ))}
    </>
  );
};
export default HouseList;
