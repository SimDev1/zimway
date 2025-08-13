import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const MeetCEO = () => {
  // Slider settings for continuous left-to-right scroll
  const settings = {
    dots: false,
    infinite: true,
    speed: 10000, // smooth continuous scroll
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <div
      className="meet-ceo"
      style={{
        backgroundImage: `url('/3d-vertical-background-with-abstract-style.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 20px",
        paddingBottom: "50px", // ✅ Extra bottom space before footer
      }}
    >
      {/* Slider Container */}
      <div
        style={{
          width: "100%",
          height: "100vh",
          margin: "0 auto",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 0 40px rgba(255, 255, 255, 0.7)",
          border: "3px solid rgba(255,255,255,0.5)",
        }}
      >
        <Slider {...settings}>
          {[1, 2, 3, 4, 5].map((num) => (
            <div
              key={num}
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              {/* Image Container */}
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "20px",
                  overflow: "hidden",
                  position: "relative",
                  border: "2px solid rgba(255,255,255,0.5)",
                }}
              >
                <img
                  src={`/ceo${num}.jpg`}
                  alt={`CEO ${num}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.src = "/ceo4.jpg";
                  }}
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background:
                      "linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(0,0,0,0.3))",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Profile Section */}
      <div
        style={{
          maxWidth: "80%",
          margin: "50px auto 0 auto",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 0 30px rgba(0,0,0,0.5)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        {/* Professional Header */}
        <h3
          style={{
            fontSize: "1.5rem",
            fontWeight: "600",
            color: "#FFD700",
            marginBottom: "10px",
            letterSpacing: "1px",
          }}
        >
          Hon. JohnPaul Iloduba
        </h3>
        <h2
          style={{
            fontSize: "2.8rem",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          Entrepreneur | Politician | Pastor
        </h2>

        <p style={{ fontSize: "1.3rem", lineHeight: "2rem" }}>
          I am a young billionaire entrepreneur and politician, with diversified
          investments in real estate, oil and gas, finance, and general trading.
          Born on 21st March, I entered politics in 2019 with the vision of
          representing the people of Awka North in the Anambra State House of
          Assembly.
        </p>
        <p
          style={{ fontSize: "1.3rem", lineHeight: "2rem", marginTop: "15px" }}
        >
          I am also a pastor and the founder of{" "}
          <span style={{ fontWeight: "bold", color: "#FFD700" }}>
            Riches of Christ International Gospel Centre
          </span>
          , where faith and purpose intersect. Through this platform, I
          established an NGO dedicated to helping the less privileged, providing
          support and opportunities to empower communities.
        </p>
        <p
          style={{ fontSize: "1.3rem", lineHeight: "2rem", marginTop: "15px" }}
        >
          Driven by faith, service, and impactful leadership, I strive to create
          meaningful change in business, politics, and humanitarian efforts.
        </p>
      </div>
    </div>
  );
};

export default MeetCEO;
