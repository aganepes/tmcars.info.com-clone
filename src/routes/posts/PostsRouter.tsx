import React from 'react'
import { Route, Routes } from 'react-router-dom';
import CarsPage  from '@/pages/posts/PostsPage';
import CarDetailPage  from '@/pages/posts/PostDetailPage';

function PostsRoute() {
  return (
    <Routes>
      <Route index element={<CarsPage />} />
      <Route path=":carId" element={<CarDetailPage />} />
    </Routes>
  )
}

export default PostsRoute;