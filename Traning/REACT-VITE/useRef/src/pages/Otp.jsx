import React,{useRef} from 'react'
function OTPInput() {
    const inputs= Array.from({ length: 6 }, () => useRef(null));
    const handleChange = (e, index) => {
        const value = e.target.value;
        if (value.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].current.focus();
        }
           
    }

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && index > 0 && e.target.value === '') {
            inputs[index - 1].current.focus();
        }
    }
    return(
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '20px' }}>
            {inputs.map((input, index) => (
                <input
                    key={index}
                    ref={input}
                    type="text"
                    maxLength="1"
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    style={{
                        width: '40px',
                        height: '40px',
                        fontSize: '24px',
                        textAlign: 'center',
                        borderRadius: '8px',
                        border: '1px solid #ccc'
                    }}
                />
            ))}
        </div>
    )
}


export default  OTPInput
