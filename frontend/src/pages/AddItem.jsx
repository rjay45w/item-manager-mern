import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './AddItem.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function AddItem() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: '',
    warrantyPeriod: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const itemData = {
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        warrantyPeriod: Number(formData.warrantyPeriod)
      }
      
      await axios.post(`${API_URL}/items`, itemData)
      navigate('/')
    } catch (error) {
      console.error('Error adding item:', error)
      alert('Error adding item. Please try again.')
    }
  }

  return (
    <div className="container">
      <h2>Add New Item</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label>Item Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter item name"
          />
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter item description"
            rows="3"
          />
        </div>
        
        <div className="form-group">
          <label>Price *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="Enter price"
          />
        </div>
        
        <div className="form-group">
          <label>Quantity *</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
            min="0"
            placeholder="Enter quantity"
          />
        </div>
        
        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Enter category"
          />
        </div>
        
        <div className="form-group">
          <label>Warranty Period (months)</label>
          <input
            type="number"
            name="warrantyPeriod"
            value={formData.warrantyPeriod}
            onChange={handleChange}
            min="0"
            placeholder="Enter warranty period in months"
          />
        </div>
        
        <button type="submit" className="submit-btn">Add Item</button>
      </form>
    </div>
  )
}

export default AddItem