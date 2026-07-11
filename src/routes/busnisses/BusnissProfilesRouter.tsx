import React from 'react'
import { Route, Routes } from 'react-router-dom';
import CarsPage  from '@/pages/busnissProfile/BusnissProfilesPage';
import CarDetailPage  from '@/pages/busnissProfile/BusnissProfileDetailPage';

function BusnissProfilesRoute() {
  return (
    <Routes>
      <Route index element={<CarsPage />} />
      <Route path=":carId" element={<CarDetailPage />} />
    </Routes>
  )
}

export default BusnissProfilesRoute;