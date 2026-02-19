// Import the ShoppingItem component
import ShoppingItem from './ShoppingItem'

// Component to display all shopping items in a list
function ShoppingList({ items, onTogglePurchased, onUpdateQuantity }) {
  // Map through items array and render each item
  return (
    <section className="shopping-list">
      {items.map(item => (
        <ShoppingItem
          key={item.id}
          item={item}
          onTogglePurchased={onTogglePurchased}
          onUpdateQuantity={onUpdateQuantity}
        />
      ))}
    </section>
  )
}

export default ShoppingList