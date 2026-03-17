import './App.css'
import Header from './Header/Header'
import Shortcut from './Shortcuts/Shortcut'
import Banner from './Banner/Banner'
import BookScroll from './Book/BookScroll'
import Explore from './Explore/Explore'
import Footer from './Footer/Footer'

import bookpile from './assets/books.png'
import bookpile2 from './assets/book-pile.png'
import bookreaderMale from './assets/bookreader.png'
import bookreaderFemale from './assets/bookreader2.png'

function App() {

  return (
    <>
      <Header/>
      <Shortcut/>
      <Banner 
        image1={bookreaderMale} 
        info="Utforska våran stora rea idag" 
        title="20% På Utvalda Böcker"
        buttonText="Köp nu" 
        image2={bookpile}
      />
      <BookScroll/>
      <Banner 
        image1={bookpile2} 
        info="Ta del av våra generösa medlemsförmåner" 
        title="Upp till 50% på ditt första köp"
        buttonText="Registrera dig nu" 
        image2={bookreaderFemale}
      />
      <Explore/>
      <Footer/>
    </>
  )
}

export default App
