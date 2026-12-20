import Parent from './pages/parent'
import './App.css'

function App() {

  const username = "Admin";

  return (
    <>
      <Parent name={username} />
    </>
  )
}

export default App
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Focus from './pages/focus'
// import Counter from './pages/counter'
// import OTPInput from './pages/Otp'
// import Carousel from './pages/Slider'
// import UseMemo from './pages/usememo'
// import Mart from './pages/mart'
// import  EventManager from './pages/Eventmanager'
// import childcomponents from './pages/childcomponents'
// import parent from './pages/parent'
// function App() {
 
// const username = "Value for money";
//   return (
//     <>
//     <childcomponents/>
//     <parent name={usename}/>
//      {/* <Focus/> */}
//      {/* <Counter/> */}
//      {/* <OTPInput/> */}
//      {/* <Carousel/> */}
//      {/* <UseMemo/> */}
//      {/* <Mart/> */}
//      {/* < EventManager/> */}
//     </>
//   )
// }

// export default App
