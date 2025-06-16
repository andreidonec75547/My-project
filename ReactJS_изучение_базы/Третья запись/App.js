import React from "react";
import Header from "./components/Header";
import Centre from "./components/Centre";
import Basement from "./components/Basement";
import Image from "./components/image";
import logo from "./img/logo_miky.png";
import logo_basement from "./img/logo.jpg"

class App extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            helpText: "Help text",
            userData: ""
        }

        this.inputClick = this.inputClick.bind(this) // второе решение проблемы
    }

    helpText = "Help text"
    render() {
        return (<div className="name">
            <Header title="Шапка сайта" name="проверка" />
            <Header title="Шапка сайта!" />
            <Header title="!!!" />
            <h1>{this.state.helpText}</h1>
            <h2>{this.state.userData}</h2> {/* выводим значения которые пишет пользователь из userData */}
            <input placeholder={this.state.helpText} 
                onChange={event => this.setState({ userData: event.target.value })} // отслеживаем что написвл нвш пользователь и сохраняем значения в userData
                onClick={this.inputClick} onMouseEnter={this.mouseOver} />
            <p>{this.state.helpText === "Help text!" ? "Yes" : "No"}</p>
            <Centre />
            <Image image={logo} />
            <Basement />
            <img src={logo_basement} className="logo_img"/>
        </div>)
    }

    inputClick() {
        this.setState({helpText: "Changed"}) // возникаает ошибка setState, 
                                             // первое решение inputClick = () => {}, 
                                             // второе решение на 16 строке, 
                                             // в первом решение функция является сама по себе обработчиком, 
                                             // а во втором вызывается в строке 16.
        console.log("Clicked")
    }
    mouseOver() {console.log("Mouse Over")}
}

export default App
