import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const URL = "https://services.swpc.noaa.gov/json/ovation_aurora_latest.json";

// NOAA uses longitudes from 0 to 359, while Mapbox uses -180 to 180
const findProbability = ({ long, lat, result }) => {
  const noaaLong = (Math.round(long) + 360) % 360;
  const noaaLat = Math.round(lat);

  const found = result.coordinates.find(
    (c) => c[0] === noaaLong && c[1] === noaaLat,
  );

  return found ? `${found[2]}%` : "?";
};

const DisplayKp = () => {
  const long = useSelector((state) => state.longitude);
  const lat = useSelector((state) => state.latitude);

  const [showdDisplay, setShowDisplay] = useState(null);
  const hasLocation = long != null && lat != null;

  useEffect(() => {
    if (!hasLocation) return;

    const fetchData = async () => {
      const response = await fetch(URL);
      const result = await response.json();

      setShowDisplay(findProbability({ long, lat, result }));
    };

    fetchData();
  }, [long, lat, hasLocation]);

  return (
    setShowDisplay !== null && (
      <div className="mx-auto my-8 p-4 md:w-[30rem] lg:w-[30rem] w-[20rem] text-center">
        <p className="text-white font-semibold lg:text-3xl md:text-2xl text-xl  font-main">
          CURRENT POSSIBILITIES
        </p>
        <p className="lg:text-8xl md:text-8xl text-7xl text-murrey font-bold font-main my-[3rem] ">
          {hasLocation ? showdDisplay : "–"}
        </p>

        <div className="w-full bg-white rounded-full h-7 dark:bg-gray-600 mt-7">
          <div
            className="bg-linear-to-r from-purple-400 to-green-400 bg-opacity-60 h-7 rounded-full"
            style={{
              width: hasLocation && showdDisplay ? showdDisplay : 0,
            }}></div>
        </div>
      </div>
    )
  );
};

export default DisplayKp;
