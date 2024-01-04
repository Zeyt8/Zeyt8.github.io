import { Container } from "react-bootstrap";
import { useEffect } from "react";

import Navigation from "../components/home/general/Navigation";
import Banner from "../components/home/general/Banner";
import AboutMe from "../components/home/about-me/AboutMe";
import ProfessionalWork from "../components/home/professional-work/ProfessionalWork";
import OtherReleases from "../components/home/other-releases/OtherReleases";
import Projects from "../components/home/projects/Projects";
import Footer from "../components/Footer";

import classes from "./Home.module.css";

function Home() {
    useEffect(() => {
		document.title = "Home";
		window.scrollTo({ top: 0, behavior: 'instant' });
	});

    return (
        <body className={classes.body}>
            <Navigation bgColor="#141414" home={true} />
            <section id="home"><Banner /></section>
            <Container className="pt-3"></Container>
            <section id="about"><AboutMe /></section>
            <Container className="pt-3"></Container>
            <section id="game-releases"><ProfessionalWork /></section>
            <Container className="pt-3"></Container>
            <section id="long-term-projects"><OtherReleases /></section>
            <Container className="pt-3"></Container>
            <section id="other-projects"><Projects /></section>
            <Footer pad={true} bgColor="#BA9871" />
        </body>
    );
}

export default Home;
