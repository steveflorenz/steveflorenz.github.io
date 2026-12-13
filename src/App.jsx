import useIntro from "./hooks/useIntro";
import Loader from "./components/Loader";
import Welcome from "./components/Welcome";
import Deck from "./components/Deck";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import TopNav from "./components/TopNav";

export default function App() {
  const { phase, progress, welcomeActive, enter } = useIntro();

  return (
    <>
      <Loader progress={progress} hidden={phase !== "loading"} />
      <Welcome
        active={welcomeActive}
        exiting={phase === "main"}
        onEnter={enter}
      />

      <TopNav />

      {/* Cards render from the start, underneath the intro overlays */}
      <Deck>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Certificates />
        <Contact />
      </Deck>
    </>
  );
}
