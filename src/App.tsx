import { Outlet } from "react-router-dom"
import { Navbar } from "./Components/Navbar"
import { Footer } from "./Components/Footer"


export const App = () => {
  return (
    <div className="bg-[#e4e0e0] text-[#222] min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}