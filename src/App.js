import './App.css'
import {Switch, Route} from 'react-router-dom'
import Home from './components/Home'
import Toprated from './components/Toprated'
import Upcoming from './components/Upcoming'
import MovieDetails from './components/Moviedetails'
import Searchedmovies from './components/SearchedMovies'
import Navbar from './components/Navbar'

const App = () => (
  <div className="bgc">
    <Navbar />
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/top-rated" component={Toprated} />
      <Route exact path="/upcoming" component={Upcoming} />
      <Route exact path="/moviedetails/:movieId" component={MovieDetails} />
      <Route exact path="/searchedmovies" component={Searchedmovies} />
    </Switch>
  </div>
)
export default App
