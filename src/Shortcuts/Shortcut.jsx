import "./Shortcut.css";
import bookPile from "../assets/books.png";
import categories from "../assets/categories2.png"
import authors from "../assets/authors.png"
import { Link } from "react-router";

function Shortcut() {
  return (
    <div className="shortcutsContainer">
      <div className="shortcutBox">
        <div>
          <h1>Utforska Böcker.</h1>
          <button><Link className="linkReset" to="/Library">Visa mer</Link></button>
        </div>
        <div className="shortcutBoxImage">
          <img src={bookPile} alt="pile of books" />
        </div>
      </div>

      <div className="shortcutBox">
        <div>
          <h1>Utforska Författare.</h1>
          <button>Visa mer</button>
        </div>
        <div className="shortcutBoxImage">
          <img src={authors} alt="pile of books" />
        </div>
      </div>

      <div className="shortcutBox">
        <div>
          <h1>Utforska Kategorier.</h1>
          <button>Visa mer</button>
        </div>
        <div className="shortcutBoxImage">
          <img src={categories} alt="pile of books" />
        </div>
      </div>
    </div>
  );
}

export default Shortcut;
