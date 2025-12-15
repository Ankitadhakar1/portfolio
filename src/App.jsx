import React from "react";
import './App.css';
// import { Link } from "react-router-dom";

function App(){
  return(<>

<div className="port-main">
  {/* <Link></Link> */}

{/* -----------------------------nav------------------------------- */}
  <header>
 <div class="container nav-container">
      <div class="logo">Ankita<span class="highlight">Dhakar</span></div>
      <nav>
        <ul class="nav-links">
         {/* <ul><Link></Link></ul> */}
          <li><a href="Home">HOME</a></li>
          {/* <li><a href="About">ABOUT</a></li> */}
          {/* <li><a href="Services">SERVICE</a></li> */}
          {/* <li><a href="Portfolio">PORTFOLIO</a></li> */}
          <li><a href="Resume">RESUME</a></li>
          {/* <li><a href="Blog">BLOG</a></li> */}
          <li><a href="Contact">CONTACT</a></li>
        </ul>
      </nav>
    </div>
  </header>


  {/* -----------------------------------home------------------------- */}

  <section class="hero-section">
    <div class="container hero-content">
      <div class="hero-text">
        <p class="welcome">Hello, Welcome</p>
        <h1>I m <span class="name">Ankita Dhakar</span></h1>
        <p class="description">
          I am a passionate Full Stack Developer with a strong foundation in both front-end and back-end technologies. I specialize in building responsive, scalable, and user-friendly web applications using modern frameworks and tools. 
        </p>
          <p>	Demonstrate ability to manage and deliver projects efficiently, from initial planning and design to final development and maintenance.</p>
        <button class="contact-btn">Contact us</button>
      </div>
      <div class="hero-image">
        <img src="\src\ankita1.jpg" alt="ankita dhakar" />
      </div>
    </div>

  </section>


{/* ----------------------------------------------home-section-2--------------------- */}

<section class="about-section">
    <div class="container2 about-container">
      <div class="image-wrapper">
        <div class="image-border"></div>
        <img src="\src\ankita2.jpg" alt="Profile" class="about-img" />
      </div>
      <div class="about-content">
        <h2>About <span class="highlight">Me</span></h2>
        <p >
          My name is Ankita Dhakar, and I am a dedicated Full Stack Developer with 1 year of hands-on experience in designing and developing dynamic web applications. I have successfully worked on multiple projects including a Spoof Card system, Hospital Management System, E-commerce platform, Student Testbook, Library Management, and a clone of Housing.com. 
        </p>
        <p>
          My technical skillset includes React.js, React Router (BrowserRouter), JavaScript, MySQL, and Express.js. I also have experience working with microprocessor-based systems, showcasing my versatility in both software and hardware integration. I am passionate about building user-focused solutions, solving real-world problems, and continuously expanding my technical knowledge.
        </p>
        <p>
           I enjoy solving complex problems, continuously learning new technologies, and collaborating with teams to build innovative digital experiences that make an impact.
        </p>
     
        <button class="contact-btn">Contact us</button>
      </div>
    </div>
  </section>


{/* ---------------------------------home-section-3--------------------- */}


 <section class="portfolio-section">
    <div class="container3">
      <h2>Dear <span class="highlight">Patient</span></h2>
      <p class="description">
        Your health and recovery remain our top priority. We understand that medical treatment can be a challenging experience, and we are committed to providing you with the highest standard of care, attention, and support throughout this journey. 
      </p>

      <div class="portfolio-grid">
        <div class="portfolio-item1">
          {/* <img src="https://i.ibb.co/BqPJmrx/office1.jpg" alt="Portfolio 1" /> */}
        </div>

        <div className="portfolio-grid-2"> 

           <div className="portfolio-grid-21">
        <div class="portfolio-item2">
          {/* <img src="https://i.ibb.co/1MTP8Hp/office2.jpg" alt="Portfolio 2" /> */}
        </div>
        <div class="portfolio-item3">
          {/* <img src="https://i.ibb.co/qg4WgXk/office3.jpg" alt="Portfolio 3" /> */}
        </div> </div>

          <div className="portfolio-grid-21">
        <div class="portfolio-item4">
          {/* <img src="https://i.ibb.co/YR7ZxwX/office4.jpg" alt="Portfolio 4" /> */}
        </div>
        <div class="portfolio-item5">
          {/* <img src="https://i.ibb.co/4VRMNYh/office5.jpg" alt="Portfolio 5" /> */}
        </div> </div>
        </div>
      </div>
    </div>
  </section>


{/* -------------------------------------home-section-4------------------ */}


  <section class="portfolio-section">
    <div class="container3">
      <h2>Static <span class="highlight">Website</span></h2>
    

      <div class="portfolio-grid-sec4">
        <div class="portfolio-item6">
          <img src="\src\Screenshot6.png" alt="Portfolio 1" />
        </div>
      </div>
    </div>
  </section>




{/* ----------------------------------home-section-5----------------------------- */}



  <section class="portfolio-section">
    <div class="container3">
      <h2>My <span class="highlight">Portfolio</span></h2>
      <p>“If you want a clean, modern, and truly attractive website for your business, contact me — I turn ideas into stunning digital experiences.”</p>
      <p class="description">
      “Contact me if you want a stylish, fast, and eye-catching website that brings your brand to life.”
      </p>

      <div class="portfolio-grid-sec4">
        <div class="portfolio-item6">
          <img src="\src\Screenshot7.png" alt="Portfolio 1" />
        </div>
      </div>
    </div>
  </section>



{/* -------------------------------home-section-7--------------------------- */}




  <section class="experience-section">
    <h2><span class="white-text">My</span> <span class="yellow-text">Experiences</span></h2>
    <p>
     "With 2 years of hands-on experience as a Web Designer, I specialize in creating visually appealing, user-friendly, and responsive websites that combine creativity with functionality. I have a strong command of modern design tools, UI/UX principles, and front-end technologies. My focus has always been on crafting clean layouts, improving user experience, and transforming ideas into engaging digital designs. I am passionate about innovation, detail-oriented in execution, and committed to delivering designs that not only look great but also perform seamlessly across all devices."
    </p>
  </section>



{/* -------------------------------------------home-section-6-------------------------------- */}


  <section class="contact-section">
    <div class="container6">
      <h2>Contact <span class="highlight">Me</span></h2>
      <p class="description">
       "If you are looking for a clean, modern, and attractive website that perfectly represents your brand, feel free to contact me. I create professional, user-friendly designs that not only look stunning but also deliver smooth performance on all devices. Let’s work together to bring your vision to life with a website that truly stands out."
      </p>

      <div class="contact-wrapper">
        <div class="contact-info">
          <p><p>Address _</p>  Shinde ki chawani chapper vala pul , Gwalior ,<br /> Madhaya Pradesh India</p>
          <p><p>Phone _</p> +917000635477</p>
          <p><p>E mail _</p> dhakarankita71@gmail.com</p>
          <p><p>Website _</p> www.abc.xyz.com</p>
        </div>

        <form class="contact-form">
          <input type="text" placeholder="Name" required />
          <textarea placeholder="Message" rows="6" required></textarea>
          <button type="submit">Contact us</button>
        </form>
      </div>
    </div>
  </section>






















</div>

  </>)
}
export default App;