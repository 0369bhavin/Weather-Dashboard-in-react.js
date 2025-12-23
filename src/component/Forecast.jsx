import { useSelector } from 'react-redux';

function Forecast() {
  const { forecast, error } = useSelector(state => state.weather);

  
  if (error) return <p>{error}</p>;
  if (!forecast ) return null;

  return (
    <div className="card bg-neutral text-neutral-content w-96 mt-4">
      <div className="card-body items-center text-center">
        <h2 className="card-title">Forecast (Next 4 days)</h2>

        {forecast.map((item, index) => (
          <p key={index}>
            {item.dt_txt} – {(item.main.temp-273).toFixed(1)} °C
          </p>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
