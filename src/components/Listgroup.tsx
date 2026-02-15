import { useState } from "react";
import { getCategories } from "../services/fakeCategoryService";

function Listgroup() {
  const [categories, setCategories] = useState(getCategories());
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
