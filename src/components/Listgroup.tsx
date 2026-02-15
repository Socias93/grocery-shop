import { useState } from "react";
import { getCategories } from "../services/fakeCategoryService";

const DEFAULT_CATEGORY = { _id: "", name: "All Categories" };

function Listgroup() {
  const [categories, setCategories] = useState([
    DEFAULT_CATEGORY,
    ...getCategories(),
  ]);
  return (
    <>
      <div className="list-group">
        {categories.map((category) => (
          <a
            key={category._id}
            className="list-group-item list-group-item-action">
            {category.name}
          </a>
        ))}
      </div>
    </>
  );
}

export default Listgroup;
