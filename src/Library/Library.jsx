import { Link } from "react-router"
import Footer from "../Footer/Footer"
import Explore from "../Explore/Explore"
import BookGrid from "../Book/BookGrid"
import NavBar from "../Header/NavBar"
import "./Library.css"


function Library () {

    const style = {
        border: "1px solid black",
        margin: "20px"
    }

    return (
    <>
        <div className="libraryNav"><NavBar textColor="black"/></div>
        <button style={style}><Link className="linkReset" to="/">Tillbaka till startsidan</Link></button>
        <BookGrid/>
        <Footer/>
    </>
)
}

export default Library