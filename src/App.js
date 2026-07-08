import { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react"

import { ThemeProvider } from "styled-components";
import styled from "styled-components";

import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import HeroBgAnimation from "./components/HeroBgAnimation";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { lightTheme, darkTheme } from "./utills/Theme";

import "./App.css";

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  overflow-x: hidden;
`;

const HeroWrapper = styled.div`
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: ${({ theme }) => theme.card_light};

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 150px;
    background: linear-gradient(to bottom, transparent, ${({ theme }) => theme.bg});
    z-index: 2;
    pointer-events: none;
  }
`;

const MatrixBg = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  filter: blur(0.8px);
`;

const Wrapper = styled.div`
  background: linear-gradient(
      38.73deg,
      rgba(204, 0, 187, 0.15) 0%,
      rgba(201, 32, 184, 0) 50%
    ),
    linear-gradient(
      141.27deg,
      rgba(0, 70, 209, 0) 50%,
      rgba(0, 70, 209, 0.15) 100%
    );
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 30% 98%, 0 100%);
  padding-bottom: 60px;
`;

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  console.log(openModal)

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <Router>
        <Analytics />
        <HeroWrapper>
          <MatrixBg>
            <HeroBgAnimation darkMode={darkMode} />
          </MatrixBg>
          <NavBar darkMode={darkMode} setDarkMode={setDarkMode} />
          <HeroSection />
        </HeroWrapper>
        <Body>
          <Wrapper>
            <Skills />
            <Experience darkMode={darkMode} setDarkMode={setDarkMode}/>
          </Wrapper>
          <Projects openModal={openModal} setOpenModal={setOpenModal} />
          <Wrapper>
            <Education />
            <Contact />
          </Wrapper>
          <Footer />
          {openModal.state &&
          <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
        }
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
