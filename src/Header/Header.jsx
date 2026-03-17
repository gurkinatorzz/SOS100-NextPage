import './Header.css'
import NavBar from './NavBar'

function Header () {

    return (
        <header>
            <NavBar textColor="white"/>
            <section>
                <div className='heroContainer'>
                <h1>Upptäck fantastiska böcker för varje läsare</h1>
                <p>Hitta nya favoriter bland tusentals titlar från olika genrer och författare som väntar på att bli upptäckta av dig.</p>
                <button>Utforska</button>
                </div>
            </section>
        </header>
        
    )
}

export default Header