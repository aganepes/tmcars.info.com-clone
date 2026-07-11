import React from 'react'
import { Route, Routes } from 'react-router-dom';
import CarsPage  from '@/pages/others/OthersPage';
import CarDetailPage  from '@/pages/busnissProfile/BusnissProfileDetailPage';

function OthersRoute() {
  return (
    <Routes>
      <Route index element={<CarsPage />} />
      <Route path=":carId" element={<CarDetailPage />} />
    </Routes>
  )
}

export default OthersRoute;