import { BrowserRouter, Route, Routes } from "react-router"
import viteLogo from '/vite.svg'
import './App.css'
import Home from "./pages/Home"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" index element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
