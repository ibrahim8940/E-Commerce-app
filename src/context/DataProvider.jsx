import { useState, useCallback } from "react";
import axios from "axios";
import { DataContext } from "./DataContext";

const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAllProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get("https://dummyjson.com/products?limit=150");

      setData(res.data.products);
    } catch (err) {
      setError("Failed to load products");
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        error,
        fetchAllProducts,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
