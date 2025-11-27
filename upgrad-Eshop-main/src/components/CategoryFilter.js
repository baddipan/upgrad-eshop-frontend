import "./CategoryFilter.css";

const CategoryFilter = ({ categories, onFilter }) => {
  return (
    <div className="category-filter">
      <h3>Filter by Category</h3>
      <ul>
        {categories.map((category) => (
          <li key={category} onClick={() => onFilter(category)}>
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryFilter;
