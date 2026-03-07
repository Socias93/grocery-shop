import "./App.css";
import { useState } from "react";
import { deleteGrocery, getGroceries } from "./services/fakeGroceryService";
import Favorite from "./components/Favorite";
import Navbar from "./components/Navbar";
import Listgroup from "./components/Listgroup";
import Pagination from "./components/Pagination";
import { paginate } from "./components/utils";
import { Category, getCategories } from "./services/fakeCategoryService";

const DEFAULT_CATEGORY = { _id: "", name: "All Categories" };
const PAGE_SIZE = 4;

function App() {
  const [items, setItems] = useState(getGroceries());
  const [selectedPage, setSelectedPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_CATEGORY);

  function handleDelete(id: string) {
    const newItems = items.filter((item) => item._id !== id);
    setItems(newItems);
    deleteGrocery(id);
    console.log(newItems);
  }

  function handleFavor(id: string) {
    const newItem = items.map((item) => {
      if (item._id === id) {
        item.isFavored = !item.isFavored;
      }
      return item;
    });
    setItems(newItem);
  }

  function handleCategorySelct(category: Category) {
    setSelectedCategory(category);
    setSelectedPage(1);
  }

  const filtredItems = selectedCategory._id
    ? items.filter((item) => item.category._id === selectedCategory._id)
    : items;

  const paginatedItems = paginate(filtredItems, PAGE_SIZE, selectedPage);

  return (
    <>
      <Navbar />
      <div className="row">
        <div className="col-3">
          <Listgroup
            items={[DEFAULT_CATEGORY, ...getCategories()]}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleCategorySelct}
          />
        </div>
        <div className="col">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Category</th>
                <th scope="col">Price</th>
                <th scope="col">Stock</th>
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {paginatedItems.map((item) => (
                <tr key={item._id}>
                  <td>{item.name} </td>
                  <td> {item.category.name} </td>
                  <td> {item.price} kr </td>
                  <td> {item.numberInStock} st </td>
                  <Favorite
                    isFavored={Boolean(item.isFavored)}
                    setFavored={() => handleFavor(item._id)}
                  />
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
          <Pagination
            pageSize={PAGE_SIZE}
            totalCount={filtredItems.length}
            selectedPage={selectedPage}
            setSelectedPage={setSelectedPage}
          />
        </div>
      </div>
    </>
  );
}

export default App;
