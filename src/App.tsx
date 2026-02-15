import "./App.css";
import { getGroceries } from "./services/fakeGroceryService";

function App() {
  const items = getGroceries();
  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col">Price</th>
            <th scope="col">Stock</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name} </td>
              <td> {item.category.name} </td>
              <td> {item.price} kr </td>
              <td> {item.numberInStock} st </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
