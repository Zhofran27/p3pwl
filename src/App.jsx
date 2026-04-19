import { useState } from "react"
import "./App.css"
import Card from "./components/Card"

function App() {
  const [isOn, setIsOn] = useState(false)
  const [counter, setCounter] = useState(0)

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Tugas React</h1>

      {/* Komponen 1: Toggle Button */}
      <h2>1. Toggle Button</h2>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? "Matikan" : "Aktifkan"}
      </button>
      <p>Status: {isOn ? "ON" : "OFF"}</p>

      {/* Komponen 2: Card dengan Props */}
      <h2>2. Card Component</h2>
      <Card
        judul="Belajar React"
        deskripsi="React adalah library JavaScript untuk membuat UI"
      />

      {/* Komponen 3 & 4: Counter dengan State */}
      <h2>3. Counter</h2>
      <p>Angka: {counter}</p>
      <button onClick={() => setCounter(counter + 1)}>Tambah</button>
      <button onClick={() => setCounter(counter - 1)}>Kurangi</button>
      <button onClick={() => setCounter(0)}>Reset</button>
    </div>
  )
}

export default App