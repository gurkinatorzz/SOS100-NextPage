import "./Book.css";
import BookManagement from "./BookManagement.jsx";
import { Link } from "react-router";

function BookScroll() {

    const svg = <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg>;

  return (
    <div className="bookScroll">
      <div className="infoContainer">
        <h1>Utforska böcker</h1>
        <button><Link className="linkReset" to="/Library">Visa alla </Link>{svg}</button>
      </div>

      <div className="bookContainer">
        <BookManagement sortBy="title"/>
      </div>
    </div>
  );
}

export default BookScroll;
