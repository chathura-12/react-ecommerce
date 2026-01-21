import Cart from "./components/Cart/Cart"
import NavBar from "./components/NavBar/NavBar"
import Register from "./components/Login/Register"
import ItemInfo from "./components/ItemInfo"
import LivingRoom from "./pages/LivingRoom"
import DinningRoom from "./pages/DinningRoom"
import BedRoom from "./pages/BedRoom"
import Office from "./pages/Office"
import Footer from "./components/Footer"
import { Routes, Route } from "react-router-dom"
import AllItems from "./pages/AllProducts"
import Layout from "./components/Layout"
import ShoppingCartProvider from "./components/Context/ShoppingCartContext"

function App() {
  return (
    <ShoppingCartProvider>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<AllItems/>} />
          <Route path="/living room" element={<LivingRoom />} />
          <Route path="/dinningroom" element={<DinningRoom />} />
          <Route path="/bedroom" element={<BedRoom />} />
          <Route path="/office" element={<Office />} />
        </Route>
        <Route path="/item/:id" element={<ItemInfo />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer />
    </ShoppingCartProvider>
  )
}

export default App
