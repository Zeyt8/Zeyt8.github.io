import Navigation from "../components/home/other/Navigation";
import Banner from "../components/home/other/Banner";
import AboutMe from "../components/home/about-me/AboutMe";
import ProfessionalWork from "../components/home/professional-work/ProfessionalWork";
import OtherReleases from "../components/home/other-releases/OtherReleases";
import Projects from "../components/home/projects/Projects";
import Footer from "../components/home/other/Footer";

import classes from "./Home.module.css";

function Home() {
    return (
        <body className={classes.body}>
            <Navigation />
            <section id="home"><Banner /></section>
            <section id="about"><AboutMe /></section>
            <section id="professional-work"><ProfessionalWork /></section>
            <section id="other-releases"><OtherReleases /></section>
            <section id="projects"><Projects /></section>
            <Footer />
            <script src="../scripts/script.js" />
        </body>
    );
}

export default Home;
