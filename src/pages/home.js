import React from "react";
import { useState, useEffect, useNavigate } from "react";

import styles from "./home.module.css"; // CSS Module
import cover from "../images/cover.png";
import facebook from "../images/Facebook.png";
import instagram from "../images/Instagram.png";
import twitter from "../images/Twitter.png";
import youtube from "../images/YouTube.png";
import client from "../images/circle.png";
import meghna2 from "../images/home_img.png";
import i_2000 from "../images/2000.png";
import i_2001 from "../images/2001.png";
import i_3 from "../images/i_3.png";
import i_4 from "../images/i_4.png";
import i_5 from "../images/i_5.png";
import i_6 from "../images/i_6.png";
import with_modi from "../images/with_modi.png";
import left_button from "../images/leftarrow.png";
import right_button from "../images/rightarrow.png";
import Header from '../components/Header/Header.js';
import Footer from '../components/Footer/Footer.js'
import i_7 from "../images/n_18.jpg";
import i_8 from "../images/n_19.jpg";
import i_9 from "../images/n_20.jpg";
import i_10 from "../images/n_21.jpg";
import i_11 from "../images/n_23.jpg";
import i_12 from "../images/n_24.jpg";





const Home = () => {
  useEffect(() => {
      window.scrollTo(0, 0); // Scroll to the top of the page
  }, []);

  const cards = [
    {
      title: "Boosted Local Economies",
      description:
        "Infrastructure projects like roads and electrification helped local businesses thrive, increasing employment and fostering economic growth in rural areas.",
    },
    {
      title: "Sustainable Practices Adoption",
      description:
        "Led environmental conservation efforts that improved natural resources and promoted eco-friendly practices in local communities, ensuring long-term sustainability.",
    },
    {
      title: "Leadership Development",
      description:
        "Enabled the rise of local leaders, especially women and youth, who now play key roles in decision-making and community improvement, creating a culture of leadership and innovation.",
    },
    {
      title: "Resilient Infrastructure",
      description:
        "Focused on building durable infrastructure that withstands environmental challenges, ensuring long-term benefits and preparedness for future growth.",
    },
    {
      title: "Increased Civic Engagement",
      description:
        "Encouraged active participation in governance, creating a more informed and involved citizenry that takes responsibility for community development.",
    },
    {
      title: "Strengthened Social Harmony",
      description:
        "She promoted inclusive programs, fostering dialogue and understanding, bridging divides, and addressing social issues which created platforms leading to unity and mutual respect.",
    },
  ];

  const cardData = [
    [
      {
        year: "2000s",
        title: "Early Years in Politics",
        description:
          "Inspired by her father, Shri Ramprasad Bordikar, Meghna Bordikar begins her journey in public service, engaging in local community activities and understanding the political landscape. These experiences shaped her vision for grassroots development.",
        image: i_2000,
      },
      {
        year: "2010",
        title: "Local Body Elections",
        description:
          "Meghna contests in local body elections and is elected as the group leader of the Parbhani Zilla Parishad, marking her official entry into politics. This milestone marked the beginning of her impactful leadership.",
        image: i_2001,
      },
      {
        year: "2011",
        title: "Kranti Jyoti Jagaran Abhiyan",
        description:
          "Initiates the cleanliness campaign, encouraging community participation in maintaining hygiene and sanitation. The campaign emphasizes the importance of sustainable practices and fostering a collective responsibility for a cleaner environment.",
        image: i_3,
      },
      {
        year: "2015",
        title: "Water Conservation Initiatives",
        description:
          "Launches various programs focused on sustainable water management, earning her the title of 'Jal Mitra' for her dedication to environmental conservation. Her efforts inspire eco-friendly practices, securing clean water for the future.",
        image: i_4,
      },
      {
        year: "2016",
        title: "Women and Youth Empowerment",
        description:
          "Begins implementing educational programs and skill development workshops aimed at empowering women and youth in Parbhani. These initiatives foster self-reliance and open avenues for better livelihoods.",
        image: i_5,
      },
      {
        year: "2017",
        title: "Public Sanitation Projects",
        description:
          "Before-and-after photos of public toilet facilities constructed under her initiative, highlighting the improvements made. The transformation showcases enhanced hygiene, accessibility, and overall community well-being.",
        image: i_6,
      },
      {
        year: "2018",
        title: "Launch of Water Conservation Drive",
        description: "Meghna Bordikar initiated a large-scale water conservation campaign in Jintur, focusing on rainwater harvesting and restoring traditional water reservoirs.",
        image: i_7,
      },
      {
        year: "2019",
        title: "Victory in Assembly Elections",
        description: "Meghna Bordikar won her first term as MLA from Jintur constituency, defeating NCP’s Vijay Manikrao Bhamale with a development-focused agenda.",
        image: i_8,
      },
      {
        year: "2020",
        title: "Farmer Support Schemes",
        description: "Bordikar launched initiatives to provide subsidized loans and improved irrigation facilities for farmers, boosting agricultural productivity in the region.",
        image: i_9,
      },
      {
        year: "2021",
        title: "Women's Empowerment Programs",
        description: "She introduced skill development workshops for women, empowering them to become financially independent and start small businesses.",
        image: i_10,
      },
      {
        year: "2023",
        title: "Inauguration of Smart Village Project",
        description: "Under her leadership, the first smart village in Jintur was established, incorporating modern infrastructure and digital facilities for rural development.",
        image: i_11,
      },
      {
        year: "2024",
        title: " Appointment as Minister of State",
        description: "Meghna Bordikar was appointed as Maharashtra's Minister of State, focusing on Public Health, Women & Child Development, and Water Supply portfolios.",
        image: i_12,
      },
    ],
  ];
  // const Card = ({ year, title, description, image }) => (
  //   <div className={styles.card}>
  //     <img src={image} alt={title} className={styles.cardImage} />
  //     <h3>{year}</h3>
  //     <h4>{title}</h4>
  //     <p>{description}</p>
  //   </div>
  // );

  const [currentPage, setCurrentPage] = useState(0);

  // Calculate the items to display (3 columns and 2 rows)
  const itemsPerPage = 6;
  const startIndex = currentPage * itemsPerPage;
  const visibleCards = cardData[0].slice(startIndex, startIndex + itemsPerPage);

  const handleNext = () => {
    if (startIndex + itemsPerPage < cardData[0].length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };
  const mobFlattenedCards = cardData.flat(); // Flatten the array
  const [mobCurrentIndex, setMobCurrentIndex] = useState(0); // Track the current card index

  const handleMobNext = () => {
    setMobCurrentIndex((mobPrevIndex) =>
      mobPrevIndex === mobFlattenedCards.length - 1 ? 0 : mobPrevIndex + 1
    );
  };

  const handleMobPrev = () => {
    setMobCurrentIndex((mobPrevIndex) =>
      mobPrevIndex === 0 ? mobFlattenedCards.length - 1 : mobPrevIndex - 1
    );
  };

  const [mcurrentIndex, msetCurrentIndex] = useState(0);

  const mhandlePrev = () => {
    msetCurrentIndex((mprevIndex) =>
      mprevIndex === 0 ? cards.length - 1 : mprevIndex - 1
    );
  };

  const mhandleNext = () => {
    msetCurrentIndex((mprevIndex) =>
      mprevIndex === cards.length - 1 ? 0 : mprevIndex + 1
    );
  };
  return (
    <div className={styles.outer}>
      <Header/>
      <div className={styles.container}>
        {/* Social Media Icons */}
        <div className={styles.socialmedia}>
          <div className={styles.socialIcons}>
            <a
              href="https://www.facebook.com/share/k7dRVumPPVobTUG7/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={facebook} alt="Facebook" className={styles.icon} />
            </a>
            <a
              href="https://www.instagram.com/meghnabordikar/profilecard/?igsh=MXJxYzJqZnZ4ZWVmOA=="
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={instagram} alt="Instagram" className={styles.icon} />
            </a>
            <a
              href="https://youtube.com/@mlameghnabordikardidi?si=RPE6Veo_Jy4hi8t2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={youtube} alt="YouTube" className={styles.icon} />
            </a>
            <a
              href="https://x.com/MeghnaBordikar?t=IaPNJd19XTgT4PBpPTxBiA&s=08"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={twitter} alt="Twitter" className={styles.icon} />
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.overlayText}>
          "Meghna Didi: Transforming Lives, Empowering Communities"
        </div>
      </div>
      <div className={styles.midcontainer}>
        <div className={styles.namecontainer}>
          <div className={styles.rectangle}>
            Driving Change Across Key Areas
          </div>
          <div className={styles.imagelogo}>
            <img src={client} alt="client" className={styles.client} />
          </div>
        </div>
        <div className={styles.lower}>
          <div className={styles.desclower}>
            <div className={styles.content}>
              <ul>
                <li>
                  <span> Education:</span>
                   Empowering underprivileged students with access to quality
                  education by distributing learning materials, promoting higher
                  education opportunities, and reducing dropout rates.
                </li>
                <li>
                  <span>Women Empowerment:</span> Strengthening women’s role in
                  decision-making, providing vocational training, fostering
                  financial independence, and ensuring their active
                  participation in society.
                </li>
                <li>
                  <span>Youth Development:</span> Creating skill-building
                  programs, reducing unemployment, and encouraging youth to
                  contribute to community welfare and nation-building.
                </li>
                <li>
                  <span>Environmental Conservation:</span> Leading water
                  conservation efforts, organizing plantation drives, and
                  promoting sustainable practices in agriculture and waste
                  management.
                </li>
                <li>
                  <span>Farmer Welfare:</span>
                  Supporting farmers with subsidized loans, sustainable farming
                  techniques, and advocating long-term policies to address
                  agricultural challenges effectively.
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.imagelower}>
            <img src={meghna2} alt="client" className={styles.meghna2} />
          </div>
        </div>
      </div>
      <div className={styles.carouselContainer}>
        <div className={styles.carouselheading}>
          <div className={styles.namecontainer}>
            <div className={styles.rectangle}>
              Years of Service and Growth : Journey{" "}
            </div>
            <div className={styles.imagelogo}>
              <img src={client} alt="client" className={styles.client} />
            </div>
          </div>
          <div className={styles.navButtons}>
            <button
              className={styles.navButton}
              onClick={handlePrevious}
              disabled={currentPage === 0}
            >
              &lt;
            </button>
            <button
              className={styles.navButton}
              onClick={handleNext}
              disabled={startIndex + itemsPerPage >= cardData[0].length}
            >
              &gt;
            </button>
          </div>
        </div>

        <div className={styles.cardsGrid}>
          {visibleCards.map((card, index) => (
            <div key={index} className={styles.card}>
              <img
                src={card.image}
                alt={card.title}
                className={styles.cardImage}
              />
              <h3>{card.year}</h3>
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
        <div className={styles.mobileCarousel}>
          {mobFlattenedCards.map((card, index) => (
            <div
              key={index}
              className={`${styles.mobileCard} ${
                mobCurrentIndex === index
                  ? styles.activeCard
                  : styles.hiddenCard
              }`}
            >
              {mobCurrentIndex === index && ( // Render content only for the active card
                <>
                  <img
                    src={card.image}
                    alt={card.title}
                    className={styles.mobileImage}
                  />
                  <div className={styles.mobileCardContent}>
                    <h2 className={styles.mobileYear}>{card.year}</h2>
                    <h3 className={styles.mobileTitle}>{card.title}</h3>
                    <p className={styles.mobileDescription}>
                      {card.description}
                    </p>
                  </div>
                </>
              )}
            </div>
          ))}

          <div className={styles.mobileNavigation}>
            <img
              src={left_button}
              alt="button"
              onClick={handleMobPrev}
              className={styles.mobileNavButton}
            />

            <img
              src={right_button}
              alt="button"
              onClick={handleMobNext}
              className={styles.mobileNavButton}
            />
          </div>
        </div>
      </div>
      <div className={styles.midcontainer}>
        <div className={styles.namecontainer}>
          <div className={styles.rectangle}>Legacy of Positive Change</div>
          <div className={styles.imagelogo}>
            <img src={client} alt="client" className={styles.client} />
          </div>
        </div>
        <div className={styles.low} style={{ border: "none" }}>
          <div className={styles.modi_con}>
            <img src={with_modi} alt="client" className={styles.with_modi} />
          </div>
          <div className={styles.con}>
            <div className={styles.gridContainer}>
              {cards.map((card, index) => (
                <div key={index} className={styles.gridCard}>
                  <h3 className={styles.gridTitle}>{card.title}</h3>
                  <p className={styles.gridDescription}>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.mcarouselContainer}>
      <div className={styles.mcard}>
        <h2 className={styles.mcardTitle}>{cards[mcurrentIndex].title}</h2>
        <p className={styles.mcardDescription}>
          {cards[mcurrentIndex].description}
        </p>
      </div>
      <div className={styles.mobileNavigation}>
        <img
              src={left_button}
              alt="button"
              onClick={mhandlePrev}
              className={styles.mobileNavButton}
            />       
        <img
              src={right_button}
              alt="button"
              onClick={mhandleNext}
              className={styles.mobileNavButton}
            /> 
      </div>
    </div>
      </div>
      <Footer/>
    </div>
  );
};
export default Home;
