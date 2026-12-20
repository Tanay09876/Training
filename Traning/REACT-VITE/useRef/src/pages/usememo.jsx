 import React,{useState,useMemo} from 'react'
 
 export default function Usememo() {
    const [number,setnumber]= useState('');
    const [dark,setDark]= useState(false);

    const squarenumber =useMemo(() => {
        console.log("Calculating square number");
        return number * number;
    }, [number]);

    const themeStyles = {
        backgroundColor: dark ? 'black' : 'white',
        color: dark ? 'white' : 'black',
        padding: '20px',
        borderRadius: '5px',
        textAlign: 'center',
        transition: 'background-color 0.3s, color 0.3s'

    };
    return (
        <div >
            <input type="number" value={number} onChange={(e) => setnumber(Number(e.target.value))} placeholder="Enter a number" />
            <button onClick={() => setDark(!dark)}>Toggle Dark Mode</button>
            <div style={themeStyles}>
            <h1  >Square of {number} is {squarenumber}</h1>
            </div>
        </div>
    );
 }
 

