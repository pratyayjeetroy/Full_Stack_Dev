import React, { useEffect } from "react";
import styles from "./about.module.css"; // CSS Module
import client from "../images/circle.png";
import meghna from "../images/meghna.png";
import facebook from "../images/Facebook.png";
import instagram from "../images/Instagram.png";
import twitter from "../images/Twitter.png";
import youtube from "../images/YouTube.png";
import team from "../images/team.png";
import meghna2 from "../images/meghna2.png";
import axios from "axios";
import { useState, useNavigate } from "react";
import { Link } from "react-router-dom";
import Header from '../components/Header/Header.js';
import Footer from '../components/Footer/Footer.js'
import { useLanguage } from '../context/LanguageContext';
import translations from '../components/translation.js';
const About = () => {
  const { language } = useLanguage();
  const t = translations[language];
  useEffect(() => {
      window.scrollTo(0, 0); // Scroll to the top of the page
  }, []);
  //   const navigate = useNavigate();
  //   const navigatePath = (path) => {
  //     navigate(path);
  //   };

  return (
    <div>
      <Header/>
    <div className={styles.outer}>
      
      <div className={styles.namecontainer}>
        <div className={styles.rectangle}>
        {t.about}        </div>
        <div className={styles.imagelogo}>
          <img src={client} alt="client" className={styles.client} />
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.imageSection}>
          <img src={meghna} alt="client" className={styles.meghna} />
        </div>
        <div className={styles.descContainer}>
          <div className={styles.head}>
          {t.visionaryLeader}          </div>
          <div className={styles.description}>
            Mrs. Meghna Dipak Sakore Bordikar is one of the strongest women
            politicians in Marathwada. Representing Jintur, Parbhani in the 2019
            Maharashtra Legislative Assembly elections, she secured her victory
            with a margin of 3,717 votes. Known as "Didi" by her constituents,
            she is a problem-solver with a clear vision for societal welfare.
            Her commitment ensures that no family in Parbhani is wronged. During
            her tenure as a member of the Parbhani Zilla Parishad, she
            spearheaded several impactful initiatives such as subsidized loans
            for farmers, maintaining fertilizer reserves, and directing
            resources towards water sector improvement, sustainable irrigation,
            and agricultural development. Her two-decade-long record of public
            service highlights her unwavering dedication to the people of
            Parbhani.{" "}
          </div>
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
        </div>
      </div>

      {/* Updated container2 */}
      <div className={styles.middlesec}>
        <div className={styles.container2}>
          <div className={styles.superhead}>Background</div>
          <div className={styles.head2}>A Legacy of Leadership and Service</div>
          <div className={styles.description2}>
            Mrs. Meghna Bordikar-Sakore was born into a political family. Her
            father, Shri Ramprasad Bordikar, was a Member of the Legislative
            Assembly, giving her invaluable exposure to the field of politics.
            However, her initial career aspirations lay elsewhere. It was her
            strong desire to serve society that drew her to public life. She
            began her journey in local body elections, becoming the group leader
            of the Zilla Parishad. Balancing her political responsibilities with
            her personal life, she draws unwavering support from her husband,
            Mr. Deepak Sakore, an IPS officer, and their two children.
          </div>
        </div>
      </div>
      <div className={styles.lowermiddle}>
        <div className={styles.head3}>Her Beliefs</div>
        <div className={styles.head4}>
          “Politics is a medium for public service, and I am forever committed
          to serving the people.”
        </div>
        <div className={styles.description3}>
          <p>
            Mrs. Meghna Bordikar was inspired by her father, Shri Ramprasad
            Bordikar, whose political and social contributions shaped her belief
            in the power of community welfare. She envisions a Parbhani where:
          </p>
          <ul>
            <li>
              Youth and women have access to modern education and skill
              development.
            </li>
            <li>
              Residents can find quality jobs without leaving the district.
            </li>
            <li>
              Smart city planning, healthcare, and sustainable infrastructure
              enhance the quality of life.
            </li>
          </ul>
          <p>
            Her efforts are focused on improving education, environmental
            health, employment opportunities, and women empowerment. For Mrs.
            Bordikar, the path of development is indispensable, and she
            prioritizes industrial growth, water management, and sustainable
            progress in the district.
          </p>
        </div>
        <div className={styles.teamimage}>
          <img src={team} alt="client" className={styles.team} />
        </div>
      </div>
      <div className={styles.lower}>
      <div className={styles.desclower}>
        <div className={styles.content}>
      <div className={styles.head3}>Major Contributions</div>
      <p>
      Mrs. Meghna Bordikar’s impactful initiatives include:
    </p>
    <ul>
      <li>
        <span style={{ fontWeight: 500 }}>Cleanliness Drives:</span> Initiated public toilet construction and the Kranti Jyoti Jagran Abhiyan to encourage cleanliness since 2011.
      </li>
      <li>
        <span style={{ fontWeight: 500 }}>Water Conservation:</span> Known as ‘Jal Mitra,’ she actively promotes environmental and water conservation efforts.
      </li>
      <li>
        <span style={{ fontWeight: 500 }}>Women and Youth Empowerment:</span> Tackled unemployment through education and empowerment programs.
      </li>
      <li>
        <span style={{ fontWeight: 500 }}>Addiction Recovery:</span> Led campaigns to combat addiction in rural communities.
      </li>
      <li>
        <span style={{ fontWeight: 500 }}>Community Engagement:</span> Lived in villages to understand and resolve grassroots issues directly.
      </li>
    </ul>
    <p>
      Her environmentalist mindset and passion for plantation have made her a respected leader who prioritizes both societal and ecological well-being.
    </p>
      </div>
      </div>
      <div className={styles.imagelower}>
          <img src={meghna2} alt="client" className={styles.meghna2} />
        </div>
      
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default About;
