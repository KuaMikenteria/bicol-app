import { Link } from 'react-router-dom'
import './intro/intro.css' // optional if you separate styles

function Intro() {
  return (
    <div className="app">
      <h2 className="section-title">Bicol Recipes</h2>

      <div className="card-grid">
        <Link to="/list" className="image-button">
          <img
            src="/src/assets/dishes.png" // Dishes
            alt="Dishes"
          />
          <span>Dishes</span>
        </Link>

        <Link to="/list" className="image-button">
          <img
            src="/src/assets/desserts.png" // Dessert
            alt="Dessert"
          />
          <span>Dessert</span>
        </Link>

        <Link to="/list" className="image-button">
          <img
            src="/src/assets/kakanin.png" // Kakanin
            alt="Kakanin"
          />
          <span>Kakanin</span>
        </Link>
      </div>
    </div>
  )
}

export default Intro
