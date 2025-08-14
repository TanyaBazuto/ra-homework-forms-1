import { useState, useEffect } from 'react';

function Converter() {
    const [hexValue, setHexValue] = useState('#');
    const [rgbValue, setRgbValue] = useState('');
    const [isValidHex, setIsValidHex] = useState(true);

    useEffect(() => {
        const isValidHexValue = (hex) => {
            return /^#?[A-Fa-f0-9]{6}$/.test(hex);
        };

        if (hexValue.length === 7) {
            if (isValidHexValue(hexValue)) {
                setIsValidHex(true);
                const rgb = hexToRgb(hexValue);
                setRgbValue(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`);
            } else {
                setIsValidHex(false);
                setRgbValue('');
            }
        } else {
            setRgbValue(''); 
        }
    }, [hexValue]);


    const handleHexChange = (event) => {
        setHexValue(event.target.value);
    };

    
    const hexToRgb = (hex) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return { r, g, b };
    };


    return (
        <div className='converter' style={{
            backgroundColor: isValidHex && rgbValue ? rgbValue : 'white'
        }}>
            <label htmlFor="hexValue">
                <p className='hint'>Enter the color code in hex format (#RRGGBB):</p>
                <input className='hex'
                    type="text"
                    value={hexValue}
                    onChange={handleHexChange}
                    maxLength="7"
                />
            </label>

            <div className='rgb'>
                {hexValue.length === 7 && !isValidHex && <div className='error'>Ошибка!</div>}
                {isValidHex && rgbValue && <p>{ rgbValue }</p>}
            </div>
        </div>
    );
}

export default Converter;
