import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Intro from './pages/Intro'
import Dishes from './pages/Dishes.tsx'

import Article from './pages/Article'

{/*
 
import Dishes from './pages/Dishes'
import Kakanin from './pages/Kakanin'  
import Desserts from './pages/Desserts'

*/}


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/intro" element={<Intro />} />
        <Route path="/Dishes" element={<Dishes />} />

        {/*
        <Route path="/Dishes" element={<Dishes />} />
        <Route path="/Kakanin" element={<Kakanin />} />
        <Route path="/Desserts" element={<Desserts />} />
        */}

        <Route path="/article" element={<Article />} />
      </Routes>
    </Router>
  );
}

export default App;
