import './index.css'
import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'

const Movie = props => {
  const {mov} = props
  const {id, title, poster, ratings} = mov

  return (
    <div className="mpcon">
      <img className="poster" src={poster} alt={title} />
      <p className="title">{title}</p>
      <p className="ratings">
        <span className="tmdb">TMDB: </span> {ratings}{' '}
        <span>
          <FaStar size={12} />
        </span>
      </p>
      <Link to={`/moviedetails/${id}`}>
        <button type="button" className="vdb">
          View Details
        </button>
      </Link>
    </div>
  )
}

export default Movie
