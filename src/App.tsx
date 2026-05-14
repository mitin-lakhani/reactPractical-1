import Footer from "./components/Footer";
import Header from "./components/Header"
import Hero from "./pages/HeroSection";
import { Outlet } from "react-router-dom";
function App() {
  return (
    <>  
      <Header/>
      <Outlet/>
      <Hero/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default App
