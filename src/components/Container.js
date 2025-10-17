import React from 'react';

export function Container({children, className="", as: Tag="div"}){
    return(
        <Tag className={'container ${className}'.trim()}>{children}</Tag>
    );
}