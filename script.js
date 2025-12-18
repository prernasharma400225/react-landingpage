import topNav from './Nav.js'
import landing from './landing.js'

var container = document.querySelector('#container')

document.body.style.height = "100%",
document.body.style.backgroundColor = "rgba(250, 247, 244, 1)"
document.body.style.color = "black"
document.body.style.padding = "0px 15rem"
var root = ReactDOM.createRoot(container);
var land = React.createElement(
    'div',
    null,
    React.createElement(topNav),
    React.createElement(landing)
);
root.render(land);
