// Component to display a single shopping item
function ShoppingItem({ item, onTogglePurchased, onUpdateQuantity }) {
  return (
    <article className="shopping-item">
      {/* Checkbox and item name */}
      <label className="checkbox-container">
        <input
          type="checkbox"
          checked={item.purchased}
          onChange={() => onTogglePurchased(item.id)}
        />
        <span className="item-name">{item.name}</span>
      </label>
      
      {/* Quantity input field */}
      <input
        type="number"
        className="quantity-input"
        min="1"
        value={item.quantity}
        onChange={(e) => onUpdateQuantity(item.id, e.target.value)}
      />
    </article>
  )
}

export default ShoppingItem