import { useState } from "react";
import "./App.css";
import { getGroceries } from "./services/fakeGroceryService";

function App() {
  const [items, setItems] = useState(getGroceries());

  function handleDelete(id: string) {
    const newItems = items.filter((item) => item._id !== id);
    setItems(newItems);
    console.log(newItems);
  }

  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col">Price</th>
            <th scope="col">Stock</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name} </td>
              <td> {item.category.name} </td>
              <td> {item.price} kr </td>
              <td> {item.numberInStock} st </td>
              <td>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="btn btn-outline-dark">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
