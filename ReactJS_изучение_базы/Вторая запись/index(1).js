import { createRoot } from "react-dom/client"; // новое использование вместо вызова ReactDOM
import React from "react";

// с использованием джс х и const, 
// также используется обработчик событий.
const Header = (props) => { // функция в новом стандарте
    return (    // | props запускается в таком виде без this. 
        <header >{props.title}</header> // вместо title можно написать name и всё коректно обработается
    )
}

class Basement extends React.Component { // часто используют класс для создания компонента, 
                                         // внутри класса можно записать множество других функций которые будут добавлять функционал к основному компаненту, 
                                         // + внутри класса можно описывать различные переменные
    render() {
        return (
            <header>Подвал сайта</header>
        )
    }
}

function Centre() { // старое написание функции
    return (
        <header>Условный центр сайта</header>
    )
}

class App extends React.Component {
    helpText = "Help text"
    render() {
        return (<div className="name">
            <Header title="Шапка сайта" name="проверка" />
            <Header title="Шапка сайта!" />
            <Header title="!!!" />
            <h1>{this.helpText}</h1>
            <input placeholder={this.helpText} 
                onClick={this.inputClick} onMouseEnter={this.mouseOver} />
            <p>{this.helpText === "Help text!" ? "Yes" : "No"}</p>
            <Centre />
            <Basement />
        </div>)
    }

    inputClick() {console.log("Clicked")}
    mouseOver() {console.log("Mouse Over")}
}

const root = createRoot(document.getElementById("app"));
root.render(<App />);
