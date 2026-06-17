import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("white");

  return (
    <>
      <h1>BG Changer</h1>
      <div style={{marginLeft:"100px" , backgroundColor: "white", width: "80%", border: "2px solid black", borderRadius: "10px", padding: "20px", display: "flex", gap: "10px", justifyContent: "center"}} className="container">
        <button style={{backgroundColor:"red" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "red")}>Red</button>
        <button style={{backgroundColor:"blue" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "blue")}>Blue</button>
        <button style={{backgroundColor:"green" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "green")}>Green</button>
        <button style={{backgroundColor:"yellow" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "yellow")}>Yellow</button>
        <button style={{backgroundColor:"purple" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "purple")}>Purple</button>
        <button style={{backgroundColor:"orange" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "orange")}>Orange</button>
        <button style={{backgroundColor:"pink" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "pink")}>Pink</button>
        <button style={{backgroundColor:"cream" , width:90 , borderRadius: "6%" , fontWeight: "bold", border:"none" ,padding: "10px" , fontSize:"20px"}} onClick={() => (document.body.style.backgroundColor = "white")}>White</button>
    </div>
    </>
  )
}

export default App
