import './index.css'
import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'

class Navbar extends Component {
  state = {text: ''}

  os = () => {
    const {text} = this.state
    const c = text.trim()
    if (c !== '') {
      const {history} = this.props
      history.push(`/searchedmovies?query=${encodeURIComponent(c)}`)
      this.setState({text: ''})
    }
  }

  oc = event => {
    this.setState({
      text: event.target.value,
    })
  }

  render() {
    const {text} = this.state
    return (
      <nav className="navbar">
        <h1 className="wlogo">movieDB</h1>
        <input
          className="search"
          type="search"
          placeholder="Search for movie"
          onChange={this.oc}
          value={text}
        />
        <button type="button" className="searchbtn" onClick={this.os}>
          Search
        </button>
        <ul className="links">
          <Link className="link" to="/">
            <li className="rli">
              <button className="rbtn" type="button">
                Popular
              </button>
            </li>
          </Link>
          <Link className="link" to="/top-rated">
            <li className="rli">
              <button className="rbtn" type="button">
                Top-Rated
              </button>
            </li>
          </Link>
          <Link className="link" to="/upcoming">
            <li className="rli">
              <button className="rbtn" type="button">
                Upcoming
              </button>
            </li>
          </Link>
        </ul>
      </nav>
    )
  }
}

export default withRouter(Navbar)
