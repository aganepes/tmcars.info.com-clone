import { Routes, Route } from 'react-router-dom';
// Layouts
import RootLayout from '../components/organisms/RootLayout';
// page
import HomePage from "../pages/HomePage";
import LoginPage from '../pages/users/LoginPage';
// routes
import CarsRoute from './cars/CarsRouter';
import PartsRoute from './parts/PartsRouter';
import PostsRoute from './posts/PostsRouter';
import BusnissProfilesRoute from './busnisses/BusnissProfilesRouter';
import OthersRoute from './others/OthersRouter';
import NotFoundPage from '../pages/NotFoundPage';

function Routers() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path='cars/*' element={<CarsRoute />}/>
        <Route path='parts/*' element={<PartsRoute />}/>
        <Route path='others/*' element={<OthersRoute />}/>
        <Route path='posts/*' element={<PostsRoute />}/>
        <Route path='ads/*' element={<BusnissProfilesRoute />}/>
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage/>}/>
      </Route>
    </Routes>
  )
}

export default Routers;