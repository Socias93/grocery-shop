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
            <th scope="col">First</th>
            <th scope="col">Last</th>
            <th scope="col">Handle</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name} </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
