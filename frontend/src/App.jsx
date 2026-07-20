import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState();
  useEffect(()=>{
    fetch('http://16.16.141.81:4000/api/message')
    .then((res)=>res.json())
    .then((data)=>setMessage(data.message))
    .catch((err)=>{
      console.error('Error message : ',err);
    })
  },[]);

  return (
    <>
        <h1>Welcome to chaicode frontend</h1>
        <p>Data {message} </p>
    </>
  )
}

export default App
