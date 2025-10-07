import { Link } from 'react-router-dom'

function Desserts() {
  return (
    <div className="app">
      <div className="button-group">
        <Link to="/article"><button className="click-button">Item 1</button></Link>
        <button className="click-button">Item 2</button>
        <button className="click-button">Item 3</button>
        <button className="click-button">Item 4</button>
        <button className="click-button">Item 5</button>
      </div>
    </div>
  )
}

export default Desserts

{/* 


import BackButton from '../components/BackButton'

function List() {
  return (
    <div className="app">
      <BackButton />
      <div className="button-group">
        <Link to="/article"><button className="click-button">Item 1</button></Link>
        <button className="click-button">Item 2</button>
        <button className="click-button">Item 3</button>
        <button className="click-button">Item 4</button>
        <button className="click-button">Item 5</button>
      </div>
    </div>
  )
}


*/}