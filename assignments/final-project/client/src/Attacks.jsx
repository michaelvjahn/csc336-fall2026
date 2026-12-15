import { useState, useEffect, useRef } from 'react'
import './Attacks.css'

export default function Attacks({attacks, onPress}) {
    return(
        
        <div>
            <button className='attackButton' onClick={() => onPress(1)}>{attacks[0].name}</button>
            <button className='attackButton' onClick={() => onPress(2)}>{attacks[1].name}</button>
            <button className='attackButton' onClick={() => onPress(3)}>{attacks[2].name}</button>
            <button className='attackButton' onClick={() => onPress(4)}>{attacks[3].name}</button>
        </div>
        

    );
}