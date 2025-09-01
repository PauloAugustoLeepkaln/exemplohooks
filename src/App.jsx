import { useState } from 'react';
import './App.css'

function App() {
const [name, setName] = useState("Valor Inicial")
const [surname, setSurName] = useState("Valor Inicial")

function mudarNome(event){
  setName(event.target.value)
}
function mudarSobreNome(event){
  setSurName(event.target.value)
}

  return (
    <>
        <p>Informe seu nome</p>
        <input onChange={mudarNome}/>
        <p>Nome: {name}</p>

        <p>Informe seu Sobrenome</p>
        <input onChange={mudarSobreNome}/>
        <p>Sobrenome: {surname}</p>
    </>
  )
}

export default App
