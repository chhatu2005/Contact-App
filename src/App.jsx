import { Routes,Route, Link } from 'react-router-dom';
import './App.css';
import About from './pages/About.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
const App = () => {
  return (
    <div>
      <nav>
        <Link to ='/pages/home'>Home</Link>
        <Link to ='/pages/about'>About</Link>
        <Link to ='/pages/login'>Login</Link>
      </nav>
      <Routes>
        <Route path ='/pages/home' element ={<Home/>} />
        <Route path ='/pages/about' element ={<About/>} />
        <Route path ='/pages/login' element={<Login/>} />
      </Routes>
    </div>
  )
}

export default App