import { Routes, Route, Link, useParams } from 'react-router-dom'  
import { film } from './film'
import { PiFilmSlateBold } from "react-icons/pi";
import { FaStar } from "react-icons/fa";
import { FaTags } from 'react-icons/fa'
import { CiCalendar } from "react-icons/ci";
import { FaVideo } from 'react-icons/fa'
import './App.css'

function FilmDetail(){
  const { id } = useParams();
  const films = film.find(f => f.id === parseInt(id))

  if(!films){
    return(
      <div className="container">
        <p>Film non trovato</p>
      </div>
    )
  } else {
    return (
      <div className="container">
      <p><PiFilmSlateBold />{films.titolo}</p>
      <p><FaTags /> {films.genere}</p>
      <p><CiCalendar /> {films.data_uscita}</p>
      <p><FaVideo /> {films.regista}</p>
      <p><FaStar /> {films.valutazione}</p>
      <a href="../">Torna alla home</a>
    </div>
    )
  }
}

function App() {
  return (
    <Routes>
      <Route path="/" element={
        <div>
          <div className="containers">
            <h2>Lista Film</h2>
          {film.map((film) => (
            <div key={film.id} style={{ margin: '10px 0', width: "500px" }}>
              <Link to={`/film/${film.id}`}>
                <strong><PiFilmSlateBold /> {film.titolo}</strong>
                <strong>{film.valutazione} <FaStar /></strong>
              </Link>
            </div>
          ))}
        </div>
        </div>
      } />

      <Route path="/film/:id" element={<FilmDetail />} />
    </Routes>
  )
}

export default App