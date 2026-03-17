import { useState } from "react";
import "./Book.css";
import BookManagement from "./BookManagement.jsx";

function BookGrid () {

    const [sortBy, setSortBy] = useState("latest");
    const [searchTerm, setSearchTerm] = useState("");

    return (
    <div className="bookGrid">
      <div className="bookGridInfoContainer">
            <h1>Alla böcker</h1>
            <div className="searchBar">
                <input 
                type="text" 
                placeholder="sök på titel, författare eller kategori..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button onClick={() => setSearchTerm("")}>rensa</button>
            </div>
        <div className="sortBy">
            <h2>Sortera</h2>
            <select 
            id="options"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}>
                <option value="latest">Senast tillagda</option>
                <option value="id">Tidigast tillagda</option>
                <option value="title">Namn fallande (A-Ö)</option>
                <option value="titleReversed">Namn stigande (Ö-A)</option>
                <option value="author">Författare</option>
                <option value="category">Kategori</option>
                <option value="year">Utgivningsår (nyast först)</option>
                <option value="yearReversed">Utgivningsår (äldst först)</option>
            </select>
        </div>
      </div>

      <div className="bookGridContainer">
        <BookManagement sortBy={sortBy} searchTerm={searchTerm}/>
      </div>
    </div>
    )
}

export default BookGrid