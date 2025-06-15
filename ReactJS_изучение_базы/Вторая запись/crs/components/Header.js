import React from "react";

// с использованием джс х и const, 
// также используется обработчик событий.
const Header = (props) => { // функция в новом стандарте
    return (    // | props запускается в таком виде без this. 
        <header className="header">{props.title}</header> // вместо title можно написать name и всё коректно обработается
    )
}

export default Header
