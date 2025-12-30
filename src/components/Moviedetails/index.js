import './index.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'

const apikey = 'd7af5a0c30b807775346be99ca7d562d'

const Cast = props => {
  const {ci} = props
  const {poster, original, character} = ci

  return (
    <div className="mpcon">
      <img className="cimg" src={poster} alt={character} />
      <p className="mdp">{original}</p>
      <p className="mdp">({character})</p>
    </div>
  )
}

class Moviedetails extends Component {
  state = {loading: true, movies: {}, cast: []}

  componentDidMount() {
    this.getdetails()
  }

  formatresult = mov => ({
    id: mov.id,
    title: mov.title,
    poster: `https://image.tmdb.org/t/p/w500/${mov.backdrop_path}`,
    ratings: mov.vote_average,
    overview: mov.overview,
    genres: mov.genres.map(i => i.name).join(', '),
    budget: mov.budget,
    revenue: mov.revenue,
    runtime: mov.runtime,
    releaseDate: mov.release_date,
    productionCompanies: mov.production_companies.map(i => i.name).join(', '),
    languages: mov.spoken_languages.map(i => i.name).join(', '),
  })

  formatcast = cast => ({
    id: cast.cast_id,
    character: cast.character,
    original: cast.original_name,
    poster: `https://image.tmdb.org/t/p/w500/${cast.profile_path}`,
  })

  getdetails = async () => {
    const {match} = this.props
    const {params} = match
    const {movieId} = params
    const url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apikey}&language=en-US&page=1`
    const curl = `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${apikey}&language=en-US`
    const response = await fetch(url)
    const data = await response.json()
    const cresponse = await fetch(curl)
    const cdata = await cresponse.json()
    if (response.ok) {
      const fresults = this.formatresult(data)
      const fcast = cdata.cast.map(ci => this.formatcast(ci))
      this.setState({loading: false, movies: fresults, cast: fcast})
    }
  }

  render() {
    const {loading, movies, cast} = this.state
    const {
      title,
      poster,
      ratings,
      overview,
      genres,
      budget,
      revenue,
      runtime,
      releaseDate,
      productionCompanies,
      languages,
    } = movies
    return loading ? (
      <div className="lcon">
        <Loader type="ThreeDots" color="#00BFFF" height={80} width={80} />
      </div>
    ) : (
      <div className="mdcon">
        <h1 className="mdh">Movie Details</h1>
        <p className="mdp">Genres: {genres}</p>
        <p className="mdp">Languages: {languages}</p>
        <h1 className="mdtitle">{title}</h1>
        <img className="mdposter" src={poster} alt={title} />
        <p className="mdratings">
          Ratings: {ratings}{' '}
          <span>
            <FaStar size={12} />
          </span>
        </p>
        <p className="mdp">Release Date: {releaseDate}</p>
        <p className="mdp">Runtime: {runtime} minutes</p>
        <p className="mdp">Plot: {overview}</p>
        <h1 className="mdf">Financials</h1>
        <p className="mdp">
          Producers: <span className="currency">{productionCompanies}</span>
        </p>
        <p className="mdp">
          Budget: <span className="currency">{budget / 1000000} million $</span>
        </p>
        <p>
          Revenue:{' '}
          <span className="currency">{revenue / 1000000} million $</span>
        </p>
        <h1 className="mdh">Cast</h1>
        <ul className="cul">
          {cast.map(ci => (
            <Cast key={ci.id} ci={ci} />
          ))}
        </ul>
      </div>
    )
  }
}

export default Moviedetails
