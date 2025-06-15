import React from "react";
import Header from "./components/Header";
import Centre from "./components/Centre";
import Basement from "./components/Basement";
import Image from "./components/image";
import logo from "./img/logo_miky.png";
import logo_basement from "./img/logo.jpg"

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
            <Image image={logo} />
            <Basement />
            <img src={logo_basement} className="logo_img"/>
        </div>)
    }

    inputClick() {console.log("Clicked")}
    mouseOver() {console.log("Mouse Over")}
}

export default App
