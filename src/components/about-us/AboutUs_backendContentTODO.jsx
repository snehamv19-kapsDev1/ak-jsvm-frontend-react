import { useEffect, useState } from "react";
import contentApi from "../../api/contentApi"; // Axios instance using CONFIG.AUTH_SERVICE_URL

function AboutUs() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        console.log("Calling API...");
        const res = await contentApi.get("/aboutus");
        console.log("Response:", res.data);
        setContent(res.data);
      } catch (err) {
        console.error("Error fetching content:", err);
      }
    };
  
    fetchContent();
  }, []);
  
  return (
    <div>
      <h1>About Us</h1>
  
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
  
}

export default AboutUs;
