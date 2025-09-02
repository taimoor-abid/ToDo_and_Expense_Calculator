import './App.css'
import { BrowserRouter as Router,Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Expense from './Pages/Expense'
function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/expense' element={<Expense/>}/>
      </Routes>
    </Router>
  )
}

export default App
