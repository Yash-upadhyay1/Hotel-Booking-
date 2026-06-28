import Navbar from './components/Navbar'
import { Routes,Route,useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'


function App() {
 const isOwnerPath= useLocation().pathname.includes("owner");
  return ( 
    <div>
     {!isOwnerPath && <Navbar/>}
     <div>
    <Routes className='min-h-[70vh]'>
      <Route path='/' element={<Home/>}/>
    </Routes>
     </div>
    </div>
  )
}

export default App
