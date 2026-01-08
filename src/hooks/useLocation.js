import { useEffect, useState } from "react";

const useLocation = () => {
  const [location, setLocation] = useState("Add Address");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation("Location not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Reverse geocoding (FREE API)
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Your Location";

          setLocation(city);
        } catch {
          setLocation("Location Error");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLocation("Permission denied");
        setLoading(false);
      }
    );
  }, []);

  return { location, loading };
};

export default useLocation;
