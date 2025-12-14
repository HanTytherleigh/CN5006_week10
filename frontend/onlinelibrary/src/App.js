import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";  
import BookForm from "./components/AddBooks"  //changed (must be in pascal case)
import BookUpDateForm from "./components/BookUpdate" 
import FncDisplayBooks from "./components/DsplyBk_fnCompt" 
import DeleteBook  from "./components/Delete_Book"; 

export default class App extends Component {
  render() {
    return (
      <Router>
        <div className="container">
          <center><h2>Online Book Library using React</h2></center>
          <br/>
          <nav className="navbar navbar-expand-lg navbar-light bg-success">
            <Link to={"/"} className="navbar-brand"><h4>Add a Book</h4></Link>
            <Link to={"/displaybooks"} className="navbar-brand"><h4>Display All Books</h4></Link>
          </nav>
          <br/>
          <Routes>
            <Route exact path="/" element={<BookForm/>} /> 
            <Route path="/edit/:id" element={<BookUpDateForm/>} />
            <Route path="/displaybooks" element={<FncDisplayBooks/>} />
            <Route path="/Delete/:id" element={<DeleteBook/>} />
          </Routes>
        </div>
      </Router>
    );
  }
}
       