import React from "react";

class Image extends React.Component {
    render(props) {
       return (
            <img src={this.props.image} className="logo_img"/> // так как здесь используется class, то надо использовать this
        ) 
    }
}

export default Image
