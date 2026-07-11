import React from 'react'
import { Route, Routes } from 'react-router-dom';
import CarsPage  from '@/pages/parts/PartsPage';
import CarDetailPage  from '@/pages/parts/PartDetailPage';

function PartsRoute() {
  return (
    <Routes>
      <Route index element={<CarsPage />} />
      <Route path=":carId" element={<CarDetailPage />} />
    </Routes>
  )
}

export default PartsRoute;