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

  // ✅ Get unique values for a property
  const getUniqueCategory = (data, property) => {
    if (!data) return [];
    const allValues = data.map((item) => item[property]);
    const uniqueValues = [...new Set(allValues)]; // remove duplicates
    return uniqueValues;
  };

  const categoryOnlyData = getUniqueCategory(data, "category");
  const brandOnlyData = getUniqueCategory(data, "brand");

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        error,
        fetchAllProducts,
        categoryOnlyData,
        brandOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
