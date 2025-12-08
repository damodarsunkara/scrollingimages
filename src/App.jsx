import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import Box from "@mui/material/Box";

const App = () => {
  const [images, setImages] = useState([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Memoized getData — depends only on page number
  const getData = useCallback(async () => {
    if (loading) return;

    try {
      setLoading(true);

      const response = await axios.get(
        `https://api.unsplash.com/photos?client_id=56qnVJyhGHITLTL3tLLe4Q8vO54YfPH3m0WElFt4Jzk&page=${pages}&per_page=10`
      );

      setImages((prev) => [...prev, ...response.data]);
      setPages((prev) => prev + 1);

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [loading, pages]);

  // Load first page
  useEffect(() => {
    getData();
  }, [getData]); //NO infinite loop

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    const bottom =
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 200;

    if (bottom && !loading) {
      getData();
    }
  }, [getData, loading]);

  // Attach scroll listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <>
    <Box sx={{display:'flex',justifyContent:"center"}}>
      <h6 style={{fontSize:"20px",transform:"uppercase",color:"#1a1a1d"}}>INFINITE SCROLLING</h6>
    </Box>
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
        padding: "20px",
        marginTop:"2px"
      }}
    >
      {images.map((item, index) => {
        const smallImage =
          item.urls?.small || "https://via.placeholder.com/150";

        return (
          <Box
            key={index}
            sx={{
              width: "200px",
              border: "1px solid #ccc",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              srcSet={`${smallImage}?w=200&h=200&fit=crop&auto=format&dpr=2 2x`}
              src={`${smallImage}?w=200&h=200&fit=crop&auto=format`}
              alt={item.alt_description || "Unsplash image"}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <Box sx={{ padding: "10px" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  fontWeight: "500",
                  textAlign: "center",
                }}
              >
                {item.alt_description || "unsplash"}
              </p>
            </Box>
          </Box>
        );
      })}

      {loading && <p className="loading-indicator">Loading...</p>}
    </Box>
    </>
  );
};


export default App;
