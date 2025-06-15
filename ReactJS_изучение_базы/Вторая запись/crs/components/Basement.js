import React from "react";

class Basement extends React.Component { // часто используют класс для создания компонента, 
                                         // внутри класса можно записать множество других функций которые будут добавлять функционал к основному компаненту, 
                                         // + внутри класса можно описывать различные переменные
    render() {
        return (
            <header className="header">Подвал сайта</header>
        )
    }
}

export default Basement
