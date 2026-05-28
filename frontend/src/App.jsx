import profile from "./profile.jpg";
import resume from "./resume.pdf";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const navLink = {
  color: "#5c5470",
  margin: "0 15px",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "18px",
};

const iconStyle = {
  color: "#b56576",
  fontSize: "38px",
  margin: "15px",
  textDecoration: "none",
};

const skillBox = {
  backgroundColor: "#ffffff",
  padding: "18px 30px",
  borderRadius: "20px",
  color: "#6d597a",
  fontWeight: "bold",
  boxShadow: "0 10px 25px rgba(181, 101, 118, 0.12)",
};

const projectCard = {
  backgroundColor: "#ffffff",
  padding: "30px",
  borderRadius: "25px",
  width: "260px",
  boxShadow: "0 10px 25px rgba(181, 101, 118, 0.15)",
  color: "#4a4e69",
};

function App() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #fff1f5, #edf6f9, #fef6e4)",
        minHeight: "100vh",
        fontFamily: "Arial",
        padding: "40px",
        color: "#4a4e69",
      }}
    >
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "#b56576", fontSize: "45px" }}>Taniya</h2>

        <div>
          <a href="#about" style={navLink}>About</a>
          <a href="#skills" style={navLink}>Skills</a>
          <a href="#projects" style={navLink}>Projects</a>
          <a href="#contact" style={navLink}>Contact</a>
        </div>
      </nav>

      <motion.section
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          textAlign: "left",
          flexWrap: "wrap",
          gap: "50px",
          marginTop: "50px",
        }}
      >
        <div style={{ flex: 1, minWidth: "300px" }}>
          <h1 style={{ fontSize: "50px", color: "#6d597a", lineHeight: "1.1", marginBottom: "20px" }}>
            Hi, I'm Taniya Nixon👋
          </h1>

          <h2 style={{ color: "#84a59d", fontSize: "25px", marginTop: "0px", marginBottom: "30px" }}>
            Computer Science BTech Student
          </h2>

          <p style={{ fontSize: "25px", lineHeight: "1.8", maxWidth: "700px" }}>
            Passionate about web development, coding, and building beautiful modern websites.
          </p>

          <a href={resume} download>
            <button
              style={{
                marginTop: "40px",
                padding: "16px 35px",
                backgroundColor: "#f8c8dc",
                border: "none",
                borderRadius: "30px",
                color: "#4a4e69",
                fontSize: "20px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Download Resume
            </button>
          </a>

          <div style={{ marginTop: "30px" }}>
            <a href="https://www.instagram.com/_.taniy.a._/" target="_blank" style={iconStyle}>
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/in/taniya-nixon-962983368" target="_blank" style={iconStyle}>
              <FaLinkedin />
            </a>

            <a href="https://github.com/" target="_blank" style={iconStyle}>
              <FaGithub />
            </a>
          </div>
        </div>

        <div style={{ flex: 1, textAlign: "center" }}>
          <img
            src={profile}
            alt="Taniya"
            style={{
              width: "350px",
              height: "350px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "8px solid #f8c8dc",
              boxShadow: "0 12px 30px rgba(181, 101, 118, 0.25)",
            }}
          />
        </div>
      </motion.section>

      <section id="about" style={{ marginTop: "140px", textAlign: "center" }}>
        <h2 style={{ fontSize: "50px", color: "#b56576" }}>About Me</h2>
        <p style={{ maxWidth: "900px", margin: "30px auto", fontSize: "24px", lineHeight: "1.8" }}>
          I am a Computer Science student interested in frontend and backend development.
          I love learning new technologies and creating aesthetic websites.
        </p>
      </section>

      <section id="skills" style={{ marginTop: "140px", textAlign: "center" }}>
        <h2 style={{ fontSize: "50px", color: "#b56576" }}>Skills</h2>

        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center", marginTop: "40px" }}>
          <div style={skillBox}>HTML</div>
          <div style={skillBox}>CSS</div>
          <div style={skillBox}>JavaScript</div>
          <div style={skillBox}>React</div>
          <div style={skillBox}>Python</div>
        </div>
      </section>

      <section id="projects" style={{ marginTop: "140px", textAlign: "center" }}>
        <h2 style={{ fontSize: "50px", color: "#b56576" }}>Projects</h2>

        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", justifyContent: "center", marginTop: "40px" }}>
          <div style={projectCard}>
            <h3>Portfolio Website</h3>
            <p>A modern pastel aesthetic portfolio website built using React.</p>
          </div>

          <div style={projectCard}>
            <h3>Contact Form</h3>
            <p>A backend connected contact form using Node.js and Express.</p>
          </div>

          <div style={projectCard}>
            <h3>Resume Download</h3>
            <p>A resume download feature added using React.</p>
          </div>
        </div>
      </section>

      <section id="contact" style={{ marginTop: "140px", textAlign: "center", paddingBottom: "80px" }}>
        <h2 style={{ fontSize: "50px", color: "#b56576" }}>Contact Me</h2>

        <p style={{ fontSize: "22px", marginBottom: "30px" }}>
          Let's connect and build something amazing!
        </p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();

            const name = e.target.name.value;
            const email = e.target.email.value;
            const message = e.target.message.value;

            const response = await fetch("http://localhost:5000/contact", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ name, email, message }),
            });

            const data = await response.json();

            alert(data.message);
            e.target.reset();
          }}
          style={{
            maxWidth: "600px",
            margin: "auto",
            backgroundColor: "#ffffff",
            padding: "35px",
            borderRadius: "30px",
            boxShadow: "0 10px 25px rgba(181, 101, 118, 0.15)",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            style={{
              padding: "15px",
              borderRadius: "15px",
              border: "1px solid #f8c8dc",
              fontSize: "16px",
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            style={{
              padding: "15px",
              borderRadius: "15px",
              border: "1px solid #f8c8dc",
              fontSize: "16px",
            }}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows="5"
            style={{
              padding: "15px",
              borderRadius: "15px",
              border: "1px solid #f8c8dc",
              fontSize: "16px",
            }}
          ></textarea>

          <button
            type="submit"
            style={{
              padding: "15px",
              backgroundColor: "#f8c8dc",
              border: "none",
              borderRadius: "25px",
              color: "#4a4e69",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </form>
      </section>

      <footer
        style={{
          marginTop: "120px",
          textAlign: "center",
          padding: "30px",
          color: "#6d597a",
          fontSize: "18px",
        }}
      >
        © 2026 Taniya Nixon • Made with React 💖
      </footer>
    </div>
  );
}

export default App;