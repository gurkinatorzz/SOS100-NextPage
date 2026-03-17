import './Book.css'
import b1 from "../assets/BookCovers/Book.png";
import b2 from "../assets/BookCovers/Book2.png";
import b3 from "../assets/BookCovers/Book3.png";
import b4 from "../assets/BookCovers/Book4.png";
import b5 from "../assets/BookCovers/Book5.png";
import b6 from "../assets/BookCovers/Book6.png";

function Book ({ title, year, author, category}) {

    const array = [
        b1, b2, b3, b4, b5, b6 /* lagrar olika bilder på covers */
    ];

    const rnd = Math.floor(Math.random() * array.length);

    return(
        <div className="book">
            <img className='bookImage' src={array[rnd]} alt="book cover"/>
            <h1>{title}</h1>
            <p>{author}</p>
            <p>{category}</p>
            <p>{year}</p>
        </div>
    )
}

export default Book