import { BrowserRouter,Router,Route, Routes } from "react-router-dom"
import Error from './routes/Error'
import Home from './routes/Home'
import Produto from './routes/Produto'
import Header from './components/Header'
import Footer from './components/Footer'
import Sobre from './routes/Sobre'
import Login from './routes/Login'
function App() {

  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="*" element={<Error/>}/>
      <Route path="/" element={<Home/>}/>
      <Route path="/" element={<Produto/>}/>
      <Route path="/" element={<Sobre/>}/>
      <Route path="/" element={<Login/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
