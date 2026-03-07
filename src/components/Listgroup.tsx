import { Category } from "../services/fakeCategoryService";

interface Props {
  items: Category[];
  selectedCategory: Category;
  setSelectedCategory(selectedCategory: Category): void;
}

function Listgroup({ selectedCategory, setSelectedCategory, items }: Props) {
  return (
    <>
      <div className="list-group">
        {items.map((item) => (
          <a
            onClick={() => setSelectedCategory(item)}
            key={item._id}
            className={`clickable list-group-item ${selectedCategory._id === item._id ? "bg-dark text-white" : ""} `}>
            {item.name}
          </a>
        ))}
      </div>
    </>
  );
}

export default Listgroup;
