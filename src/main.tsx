import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

{ /* 
import './pages/home.css'
import './pages/intro.css'
import './pages/list.css'
import './pages/article.css'
import './pages/recipe.css'
import './pages/articles.css'
import './components/BackButton.css'
*/ }



import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
