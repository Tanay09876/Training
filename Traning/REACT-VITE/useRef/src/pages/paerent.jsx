import React, { useState } from 'react'
import childcomponents from './childcomponents'

export default function paerent() {
     const [count,setcount] = useState(0);
  return (
   
    <div>
      <h1>Count{count}</h1>
    <button onClick={()=setcount(count+1)}  >  </button>
    </div>
  )
}
