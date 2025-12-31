import './index.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Movie from '../Movie'

const apikey = 'd7af5a0c30b807775346be99ca7d562d'

class Searchedmovies extends Component {
  state = {loading: true, movies: [], page: 1}

  componentDidMount() {
    this.getdetails()
  }

  componentDidUpdate(prevProps) {
    const {location} = this.props
    const currentQuery = this.getQueryFromLocation(location)
    const prevQuery = this.getQueryFromLocation(prevProps.location)

    if (currentQuery !== prevQuery) {
      this.getdetails()
    }
  }

  getQueryFromLocation = location => {
    // location.search will be a string like "?query=searchTerm"
    const searchParams = new URLSearchParams(location.search)
    return searchParams.get('query')
  }

  formatresults = mov => ({
    id: mov.id,
    title: mov.title,
    poster: `https://image.tmdb.org/t/p/w500${mov.poster_path}`,
    ratings: mov.vote_average,
  })

  getdetails = async () => {
    this.setState({loading: true})
    const {page} = this.state
    const {location} = this.props
    const query = this.getQueryFromLocation(location)
    const searchMoviesURL = `https://api.themoviedb.org/3/search/movie?api_key=${apikey}&language=en-US&query=${query}&page=${page}`
    const response = await fetch(searchMoviesURL)
    const data = await response.json()
    const {results} = data
    if (response.ok) {
      const fresults = results.map(mov => this.formatresults(mov))
      this.setState({loading: false, movies: fresults})
    }
  }

  onClickPrev = () => {
    const {page} = this.state
    if (page > 1) {
      this.setState(prevState => ({page: prevState.page - 1}), this.getdetails)
    }
  }

  onClickNext = () => {
    this.setState(prevState => ({page: prevState.page + 1}), this.getdetails)
  }

  render() {
    const {loading, movies, page} = this.state
    return loading ? (
      <div className="lcon">
        <Loader type="ThreeDots" color="#00BFFF" height={80} width={80} />
      </div>
    ) : (
      <div className="con">
        <ul className="mul">
          {movies.map(mov => (
            <Movie key={mov.id} mov={mov} />
          ))}
        </ul>
        <div className="pagination-container">
          <button type="button" className="pbtn" onClick={this.onClickPrev}>
            Prev
          </button>
          <p className="page-num">{page}</p>
          <button type="button" className="pbtn" onClick={this.onClickNext}>
            Next
          </button>
        </div>
      </div>
    )
  }
}

export default Searchedmovies
