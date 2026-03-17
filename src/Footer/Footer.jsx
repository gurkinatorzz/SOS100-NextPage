import './Footer.css'
import { Link } from 'react-router'

function Footer () {
    return (
        <div className="footer">
            <div className='footerTop'>
            
            <div>
                <h1>NextPage™</h1>
                <p>Hitta nya favoriter bland tusentals titlar från olika genrer och författare som väntar på att bli upptäckta av dig</p>
            </div>
            <div>
                <h1>Kontakt</h1>
                <p>gujo0020@student.hv.se</p>
                <p>gurkinatorzz@hotmail.com</p>
                <p>+46703881023</p>
            </div>
            <div>
                <h1>Snabblänkar</h1>
                <p><Link className="linkReset" to="/Library">Böcker</Link></p>
                <p>Författare</p>
                <p>Kategorier</p>
                <p>REA</p>
            </div>
            <div>
                <h1>Nyhetsbrev</h1>
                <p>Prenumerera på vårat nyhetsbrev och missa aldrig nästa stora boksläpp!</p>
                <form>
                    <input type='text' placeholder='example@gmail.com'></input>
                    <input type='submit' value="Registrera"></input>
                </form>
            </div>
            </div>
            <div className='footerBottom'>
                <div>
                    <p>&copy; 2026 All rights reserved.</p>
                </div>
                <div>
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                    <p>Cookies Settings</p>
                </div>
            </div>
        </div>
    )
}

export default Footer