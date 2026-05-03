import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './AddItem.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function UpdateItem() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: '',
    warrantyPeriod: ''
  })

  useEffect(() => {
    fetchItem()
  }, [])

  const fetchItem = async () => {
    try {
      const response = await axios.get(`${API_URL}/items/${id}`)
      const item = response.data
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price,
        quantity: item.quantity,
        category: item.category,
        warrantyPeriod: item.warrantyPeriod
      })
    } catch (error) {
      console.error('Error fetching item:', error)
      navigate('/')
    }
  }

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
      
      await axios.put(`${API_URL}/items/${id}`, itemData)
      navigate('/')
    } catch (error) {
      console.error('Error updating item:', error)
      alert('Error updating item. Please try again.')
    }
  }

  return (
    <div className="container">
      <h2>Update Item</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label>Item Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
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
          />
        </div>
        
        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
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
          />
        </div>
        
        <button type="submit" className="submit-btn">Update Item</button>
      </form>
    </div>
  )
}

export default UpdateItem