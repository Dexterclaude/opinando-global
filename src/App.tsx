import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { Home } from './pages/Home'
import { Auth } from './pages/Auth'
import { Feed } from './pages/Feed'
import { Trending } from './pages/Trending'
import { SurveyDetail } from './pages/SurveyDetail'
import { CreateSurvey } from './pages/CreateSurvey'
import { Rankings } from './pages/Rankings'
import { Profile } from './pages/Profile'
import { Admin } from './pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/pesquisa/:id" element={<SurveyDetail />} />
          <Route path="/criar" element={<CreateSurvey />} />
          <Route path="/rankings" element={<Rankings />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
