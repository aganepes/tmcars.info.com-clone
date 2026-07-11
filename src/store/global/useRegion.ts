export interface Region {
  id: string;
  name: {
    tm: string;
    ru: string;
    en: string;
  }
}
export type RegionType = "ashgabat" | "ahal" | "mary" | "balkan" | "lebap" | "dashoguz" | "arkadag";

export const RegionData: Region[] = [
  {
    id: 'ashgabat',
    name: { tm: 'Aşgabat', ru: 'Ашхабад', en: 'Ashgabat' }
  },
  {
    id: 'arkadag',
    name: { tm: 'Arkadag', ru: 'Аркадаг', en: 'Arkadag' }
  },
  {
    id: 'ahal',
    name: { tm: 'Ahal welaýaty', ru: 'Ахалский велаят', en: 'Ahal Province' }
  },
  {
    id: 'balkan',
    name: { tm: 'Balkan welaýaty', ru: 'Балканский велаят', en: 'Balkan Province' }
  },
  {
    id: 'mary',
    name: { tm: 'Mary welaýaty', ru: 'Марыйский велаят', en: 'Mary Province' }
  },
  {
    id: 'lebap',
    name: { tm: 'Lebap welaýaty', ru: 'Лебапский велаят', en: 'Lebap Province' }
  },
  {
    id: 'dashoguz',
    name: { tm: 'Daşoguz welaýaty', ru: 'Дашогузский велаят', en: 'Dashoguz Province' }
  }
];

import { useState, useCallback } from 'react';

export const useRegion = () => {
  const [regionId, setRegion] = useState(() => {
    return localStorage.getItem('region') || 'ashgabat';
  });

  const changeRegion = useCallback((newRegionId: string = "ashgabat") => {
    setRegion(newRegionId);
    localStorage.setItem('region', newRegionId);
  }, []);

  return { regionId, changeRegion };
};