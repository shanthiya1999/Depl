import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Parent from './Parent'
import NoticeBoard from './NoticeBoard'

function App() {
let [name, setName] = useState("Sandya"); //HOD msg

  return (
   <>
   <NoticeBoard.Provider value={[name, setName]}>
     <Parent />
   </NoticeBoard.Provider>
   </>
  )
}

export default App
