import './index.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Movie from '../Movie'

const apikey = 'd7af5a0c30b807775346be99ca7d562d'

class Toprated extends Component {
  state = {loading: true, movies: [], page: 1}

  componentDidMount() {
    this.getdetails()
  }

  formatresults = mov => ({
    id: mov.id,
    title: mov.title,
    poster: `https://image.tmdb.org/t/p/w500${mov.poster_path}`,
    ratings: mov.vote_average,
  })

  getdetails = async () => {
    const {page} = this.state
    const topRatedMoviesURL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apikey}&language=en-US&page=${page}`
    const response = await fetch(topRatedMoviesURL)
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

export default Toprated
