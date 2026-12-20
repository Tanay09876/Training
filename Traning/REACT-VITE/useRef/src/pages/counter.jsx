
import { useState, useEffect, useRef } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    const countRef = useRef();

    useEffect(() => {
        countRef.current = count;
       
    }, [count]);
  


  return (
    <div>
       <h2>Counter current value{count}</h2>
       <h2>Counter Previous value{countRef.current}</h2>
         <button onClick={() => setCount(count + 1)}>Increment</button>
        
      
    </div>
  )
}
export default  Counter