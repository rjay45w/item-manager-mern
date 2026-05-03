import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import AddItem from './pages/AddItem'
import UpdateItem from './pages/UpdateItem'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>Item Manager</h1>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/add">Add Item</Link>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddItem />} />
          <Route path="/update/:id" element={<UpdateItem />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App