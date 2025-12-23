import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import Search from './component/Search';
import Currentwather from './component/Currentwather';
import Forecast from './component/Forecast'

import { fetchwather } from './store/Action/watheraction';

function App() {
  const city = useSelector(state => state.weather.city);
  const dispatch = useDispatch();

  useEffect(() => {
    if (city) {
      dispatch(fetchwather(city));
    }
  }, [dispatch, city]);

  return (
    <div className="p-10 flex flex-col items-center gap-10 ">
      <div className="sticky top-0 p-10 z-10 bg-base-100 w-full flex flex-col items-center">
        <h1 className="text-3xl mb-6 text-green-600">WEATHER DASHBOARD</h1>
        <Search />
      </div>
      
      <Currentwather  />
      <Forecast/>
    </div>
  );
}

export default App;
