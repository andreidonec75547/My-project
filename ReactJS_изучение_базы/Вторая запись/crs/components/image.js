// это просто как пример что img можно сделать через компонент, 
// но гораздо проше это сразу прописать в App.js имортировав туда изображение и вызвав его,
// например - <img src={logo_basement} className="logo_img"/>
import React from "react";

class Image extends React.Component {
    render(props) {
       return (
            <img src={this.props.image} className="logo_img"/> // так как здесь используется class, то надо использовать this
        ) 
    }
}

export default Image
