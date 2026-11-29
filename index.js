// let elem=document.createElement("h1")
// elem.innerText="welcome to react using index.js--DOM Manipulation"
// document.getElementById("root").appendChild(elem)

//-------------------------------------------------------------------------
//second-way
// let React=require("react");
// let ReactDOM=require("react-dom");
// ReactDOM.render(<h1>welcome to React using react&react-dom</h1>,document.getElementById('root'),()=>{
//   console.log("I am a callback function");
  
// })


//---------------------------------------------------------------------------

// import React from "react";
// import ReactDOM from 'react-dom';
// let ReactDOM=require("react-dom");
// ReactDOM.render(<h1>welcome to React using react&react-dom</h1>,document.getElementById('root'),()=>{
//   console.log("I am a callback function");
  
// })

//-------------------------------------------------------------------------
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// let myRootElem=ReactDOM.createRoot(document.getElementById("root"));
// myRootElem.render(<h1>Welcome to React using CreateROOT</h1>)

//concised version
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// ReactDOM.createRoot(document.getElementById("root")).
// render(<h1>Welcome to React using CreateROOT</h1>)
//----------------------------------------------------------------------------

// import React from 'react'
// import ReactDOM from 'react-dom/client'
// ReactDOM.createRoot(document.getElementById("root")).
// render([<h1>Welcome to React using CreateROOT</h1>,
//     <h2>This is the Beigining</h2>,<h3>so we need to wrap in other elements</h3>
// ])


// import React from 'react'
// import ReactDOM from 'react-dom/client'
// ReactDOM.createRoot(document.getElementById("root")).
// render(
// <div>
//     <h1>Welcome to React using CreateROOT</h1>
//     <h2>This is the Beigining</h2>
//     <h3>so we need to wrap in other elements</h3>
// </div>)


// import React from 'react'
// import ReactDOM from 'react-dom/client'
// ReactDOM.createRoot(document.getElementById("root")).
// render(
// <React.Fragment>
//     <h1>Welcome to React using CreateROOT</h1>
//     <h2>This is the Beigining</h2>
//     <h3>so we need to wrap in other elements</h3>
// </React.Fragment>) 



// import React from 'react'
// import ReactDOM from 'react-dom/client'
// let myName="Radhika"
// ReactDOM.createRoot(document.getElementById("root")).
// render(
// <>
//     <h1>Good Morning,{myName}</h1>
// </>) 




// import React from 'react'
// import ReactDOM from 'react-dom/client'
// let myName1="Hero";
// let myName2="Heroine";
// let coffee=100
// let KFC=300
// let expenses=600
// let sum=coffee+KFC+expenses
// ReactDOM.createRoot(document.getElementById("root")).
// render(
// <>
//     <h1>Heroine:Hi, {myName1}!</h1>
//     <h1>Hero:Hello, {myName2}!</h1>
//     <p>Heroine: How much did you spend yesterday?</p>
//     <p>Hero:I spent{coffee}Rs on coffee, {KFC}Rs on KFC, and {expenses}Rs on other Expenses. </p>
//     <p>Heroine: Okay! your total expenses are {sum}Rs.</p>
//     <p>Hero: Yes,that's correct. I'll try to spend less next time.</p>
// </>) 



// import React from 'react'
// import ReactDOM from 'react-dom/client'
// ReactDOM.createRoot(document.getElementById("root")).render(
// <>
//     <h1 contentEditable="true">Welcome to React using createRoot</h1> 
// </>) 

//----------------------------------------------------------------------------
//apply styling using external css
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import './index.css'
// ReactDOM.createRoot(document.getElementById("root")).render(
// <>
//     <h1 id="heading">Welcome to React-styling</h1>
//     <div className="imgDiv">
//         <img src="https://picsum.photos/200/300 " alt="randon thing"/>
//         </div>
//     <p>This is just to learn how to add css here im not teaching css</p> 
// </>) 



//styling using internal css
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// let headingObj={
//     color:"purple",
//     backgroundColor:"yellow",
//     textAlign:"center",
//     fontFamily:"Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif"
// }
// ReactDOM.createRoot(document.getElementById("root")).render(
// <>
//     <h1 style={headingObj}>Welcome to React-styling</h1>
//     <div className="imgDiv">
//         <img src="https://picsum.photos/200/300 " alt="randon thing"/>
//         </div>
//     <p>This is just to learn how to add css here im not teaching css</p> 
// </>) 



//styling using inline css
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// let headingObj={
//     color:"purple",
//     backgroundColor:"yellow",
//     textAlign:"center",
//     fontFamily:"Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif"
// }
// ReactDOM.createRoot(document.getElementById("root")).render(
// <>
//     <h1 style={{color:"blue",textAlign:"center"}}>Welcome to React-styling</h1>
     
// </>) 


//------------------------------------------------------------------------
//REACT TASK-1
import React from "react";
import ReactDOM from 'react-dom/client'
import "./index.css";

let greet = "";
let message = "";
let emoji = "";
let styling = {};
let cardStyle={}
const cd = new Date(2026, 10, 28, 6, 30, 25);
let time = cd.getHours();
if (time >= 5 && time < 12) {
    greet = "Good Morning!";
    message = "A beautiful day is waiting for you. Make it count!";
    emoji="🌅"

    styling = {
    backgroundColor: "#F6C56F",
    color: "#49335C"
};
cardStyle = {
    backgroundColor: "#FFF1D6",
    color: "#49335C"
};
}else if (time >= 12 && time < 17) {
    greet = "Good Afternoon!";
    message = "Keep going! Your hard work will make today amazing.";
    emoji="☀️"

    styling = {
    backgroundColor: "#FF8C69",
    color: "#FFFFFF"
};
cardStyle = {
    backgroundColor: "#713F46",
    color: "#FFFFFF"
};
}else {
    greet = "Good Night!";
    message = "Relax your mind and get ready for a beautiful tomorrow.";
    emoji="🌙"

   styling = {
    backgroundColor: "#191932",
    color: "#FFFFFF"
};
cardStyle = {
    backgroundColor: "#252B45",
    color: "#FFFFFF"
}; 
}
let date = cd.toLocaleDateString();
let currentTime = cd.toLocaleTimeString();
ReactDOM.createRoot(document.getElementById("root")).render(
    <div className="dashboard" style={styling}>
        <header className="header">
            <h4>MY DAY.</h4>
            <p>YOUR DAILY COMPANION</p>
        </header>

        <div className="greeting-card" style={cardStyle}>
            <h6 className="card-title">
                A MESSAGE JUST FOR YOU
            </h6>
            <div className="emoji">{emoji}</div>
            <h1>{greet}</h1>
            <p>{message}</p>
            <hr />
            <div className="date-time">
                <div>
                    <h6>DATE</h6>
                    <p>{date}</p>
                </div>
                <div>
                    <h6>TIME</h6>
                    <p>{currentTime}</p>
                </div>
            </div>
            <button className="amazing-btn">
                MAKE TODAY AMAZING
            </button>
        </div>
        <footer>
            Designed with ❤️ | React CSS Task
        </footer>
    </div>
);