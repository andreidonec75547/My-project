// использование джс х,
// выводит h1 и h2.
// ReactDOM.render(<div>
//     <h1>Привет</h1>
//     <h2>Hello</h2>
// </div>, document.getElementById("app"))


// написано без использования джс х, 
// а также без него усложняется написание кода.
// ReactDOM.render(React.createElement('input', {
//     placeholder: "Help text",
//     onClick: () => console.log("Clickedd"),
//     onMouseEnter: () => console.log("Mouse Over"),
// }), document.getElementById("app"))


// с использованием джс х и const, 
// также используется обработчик событий.
const inputClick = () => console.log("Clicked")
const mouseOver = () => console.log("Mouse Over")

const helpText = "Help text"

const elements = (<div className="name">
    <h1>{helpText}</h1>
    <input placeholder={helpText} 
        onClick={inputClick} onMouseEnter={mouseOver} />
    <p>{helpText == "Help text!" ? "Yes" : "No"}</p>
</div>)

const app = document.getElementById("app")

ReactDOM.render(elements, app) // ReactDOM старый способ, сейчас вместо него используют import { createRoot } from "react-dom/client"; 'для React js 19.1.0'
