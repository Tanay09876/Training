
import { useRef } from 'react';


 function Focus() {
    const inputRef = useRef(null);
    const handleFocus = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

  return (
    <div>
        <h1>Focus Example</h1>
        <input type="text" ref={inputRef} placeholder="Click the button to focus me" />
        <button onClick={handleFocus}>Focus Input</button>
      
    </div>
  )
}
export default Focus;

