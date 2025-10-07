import { Link } from 'react-router-dom'
import './home/home.css'

function Home() {
  return (
    <div className="app">
      <Link to="/intro">
        <button className="click-btn-intro">Get Started</button>
      </Link>
    </div>
  )
}

export default Home
