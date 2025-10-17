import React from 'react';

export function Button({children, onClick, disabled = false, type = "button"}){
    return(
        <button className="button" type={type} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}
