import "./SortMenu.css";

const SortMenu = ({ onSort }) => {
  return (
    <div className="sort-menu">
      <h3>Sort by</h3>
      <select onChange={(e) => onSort(e.target.value)}>
        <option value="default">Default</option>
        <option value="priceLow">Price: Low to High</option>
        <option value="priceHigh">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
};

export default SortMenu;
