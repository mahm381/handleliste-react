
// Import hooks and components
import { useState } from 'react'
import AddForm from './components/Addform'
import ShoppingList from './components/ShoppingList'
import './App.css'

// Main App component
function App() {
  // Initial state with two predefined items (one purchased)
  const [items, setItems] = useState([
    { id: 1, name: 'Egg', quantity: 1, purchased: true },
    { id: 2, name: 'Melk', quantity: 2, purchased: false }
  ])

  // Add a new item to the shopping list
  const addItem = (name, quantity) => {
    const newItem = {
      id: Date.now(),
      name: name,
      quantity: parseInt(quantity),
      purchased: false
    }
    // Add new item at the top of the list
    setItems([newItem, ...items])
  }

  // Toggle the purchased status of an item
  const togglePurchased = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, purchased: !item.purchased } : item
    ))
  }

  // Update the quantity of an item
  const updateQuantity = (id, newQuantity) => {
    const quantity = parseInt(newQuantity)
    // Only allow positive quantities
    if (quantity > 0) {
      setItems(items.map(item => 
        item.id === id ? { ...item, quantity: quantity } : item
      ))
    }
  }

  // Render the app layout with form and shopping list
  return (
    <main className="app-container">
      <section className="card">
        <h1>Handleliste</h1>
        <AddForm onAddItem={addItem} />
        <ShoppingList 
          items={items} 
          onTogglePurchased={togglePurchased}
          onUpdateQuantity={updateQuantity}
        />
      </section>
    </main>
  )
}

export default App