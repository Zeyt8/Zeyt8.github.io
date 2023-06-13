import Navigation from "../components/home/general/Navigation";
import Banner from "../components/home/general/Banner";
import AboutMe from "../components/home/about-me/AboutMe";
import ProfessionalWork from "../components/home/professional-work/ProfessionalWork";
import OtherReleases from "../components/home/other-releases/OtherReleases";
import Projects from "../components/home/projects/Projects";
import Footer from "../components/Footer";

import classes from "./Home.module.css";

function Home() {
    return (
        <body className={classes.body}>
            <Navigation bgColor="#141414" />
            <section id="home"><Banner /></section>
            <section id="about"><AboutMe /></section>
            <section id="professional-work"><ProfessionalWork /></section>
            <section id="other-releases"><OtherReleases /></section>
            <section id="projects"><Projects /></section>
            <Footer pad={true} bgColor="#BA9871" />
        </body>
    );
}

export default Home;
