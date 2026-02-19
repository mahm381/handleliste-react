// Import useState hook for form state management
import { useState } from 'react'

// Form component to add new items to the shopping list
function AddForm({ onAddItem }) {
  // State for form fields and error messages
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [error, setError] = useState('')

  // Handle form submission with validation
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!name.trim() && !quantity) {
      setError('Du må fylle ut både vare og antall')
      return
    }
    
    if (!name.trim()) {
      setError('Du må fylle ut varenavn')
      return
    }
    
    if (!quantity || parseInt(quantity) <= 0) {
      setError('Du må fylle ut antall')
      return
    }

    onAddItem(name.trim(), quantity)
    
    setName('')
    setQuantity('')
    setError('')
  }

  // Render the form with input fields
  return (
    <form onSubmit={handleSubmit} className="add-form">
      {/* Product name input */}
      <section className="form-group">
        <label htmlFor="item-name">Vare</label>
        <input
          type="text"
          id="item-name"
          placeholder="Egg..."
          value={name}
          autoComplete="off"
          onChange={(e) => {
            setName(e.target.value)
            setError('')
          }}
        />
      </section>

      {/* Quantity input */}
      <section className="form-group">
        <label htmlFor="item-quantity">Antall</label>
        <input
          type="number"
          id="item-quantity"
          placeholder="2"
          min="1"
          value={quantity}
          onChange={(e) => {
            setQuantity(e.target.value)
            setError('')
          }}
        />
      </section>

      {/* Display error message if validation fails */}
      {error && <p className="error-message">{error}</p>}

      {/* Submit button */}
      <button type="submit" className="add-button">
        Legg til vare
      </button>
    </form>
  )
}

export default AddForm


//https://claude.ai/share/052ed9e5-4350-41f7-9485-421a3ce38a60