import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Signup from "../public/pages/Signup"
import Home from "../public/pages/Home"
import Login from "../public/pages/Login"
import {ToastContainer} from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
function App() {
  

  return (
    <BrowserRouter >
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/register" element={<Signup/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
      </Routes>
     <ToastContainer/>
        
    </BrowserRouter>
  )
}

export default App
