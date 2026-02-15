import { useState } from "react";
import { getCategories } from "../services/fakeCategoryService";

const DEFAULT_CATEGORY = { _id: "", name: "All Categories" };

function Listgroup() {
  const categories = [DEFAULT_CATEGORY, ...getCategories()];
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_CATEGORY);

  return (
    <>
      <div className="list-group">
        {categories.map((category) => (
          <a
            onClick={() => setSelectedCategory(category)}
            key={category._id}
            className={`clickable list-group-item ${selectedCategory._id === category._id ? "bg-dark text-white" : ""} `}>
            {category.name}
          </a>
        ))}
      </div>
    </>
  );
}

export default Listgroup;
