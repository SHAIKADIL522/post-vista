import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from '../components/Loader';
const Home = lazy(() => import('../pages/Home'));
const PostDetail = lazy(() => import('../pages/PostDetail'));
const AppRoutes: React.FC = () => (
  <Suspense fallback={<Loader />}>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/item/:id' element={<PostDetail />} />
    </Routes>
  </Suspense>
);
export default AppRoutes;
