import React from 'react'
import { Route, Routes } from 'react-router-dom';
import CarsPage  from '@/pages/cars/CarsPage';
import CarDetailPage  from '@/pages/cars/CarDetailPage';

function CarsRoute() {
  return (
    <>
    <Routes>
      <Route index element={<CarsPage />} />
      <Route path=":carId" element={<CarDetailPage />} />
    </Routes>
    </>
  )
}

export default CarsRoute;