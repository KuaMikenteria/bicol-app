function Article() {
  return (
    <div className="article-page">
      <h1 className="article-title">Amazing Destination</h1>
      
      <img 
        className="article-image"
        src="https://via.placeholder.com/300x200" 
        alt="A beautiful scenic view"
      />

      <p className="article-caption">A stunning view of the mountains at sunset.</p>

      <p className="article-description">
        This location offers a peaceful escape with breathtaking scenery, perfect for travelers seeking solitude or adventure.
      </p>

      <ul className="article-list">
        <li>Panoramic viewpoints</li>
        <li>Hiking trails</li>
        <li>Local wildlife</li>
        <li>Eco-friendly lodging</li>
      </ul>
    </div>
  )
}

export default Article

{/* 


import BackButton from '../components/BackButton'

function Article() {
  return (
    <div className="article-page">
      <BackButton />
      <h1 className="article-title">Fresh Vegetable Stir-Fry</h1>
      //
    </div>
  )
}



*/}