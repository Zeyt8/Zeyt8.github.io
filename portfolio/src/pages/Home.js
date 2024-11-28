import { useState } from "react";

import Navigation from "../components/home/general/Navigation";
import Banner from "../components/home/general/Banner";
import AboutMe from "../components/home/about-me/AboutMe";
import ProfessionalWork from "../components/home/professional-work/ProfessionalWork";
import OtherReleases from "../components/home/other-releases/OtherReleases";
import GameJams from "../components/home/projects/GameJams"
import TeamProjects from "../components/home/projects/TeamProjects"
import Prototypes from "../components/home/projects/Prototypes"
import Footer from "../components/Footer";

import classes from "./Home.module.css";

function Home() {
    const [activeCategory, setActiveCategory] = useState("about");

    const categories = [
        { id: "about", name: "About Me", component: <AboutMe /> },
        { id: "work", name: "Work Experience", component: <AboutMe /> },
        { id: "game-releases", name: "Game Releases", component: <ProfessionalWork /> },
        { id: "long-term-projects", name: "Long-Term Projects", component: <OtherReleases /> },
        { id: "game-jams", name: "Game Jams", component: <GameJams /> },
        { id: "team-projects", name: "Team Projects", component: <TeamProjects /> },
        { id: "prototypes", name: "Prototypes", component: <Prototypes /> },
        { id: "art", name: "Art", component: <Prototypes /> },
    ];

    const midpoint = Math.ceil(categories.length / 2); // Determine split point
    const row1 = categories.slice(0, midpoint);
    const row2 = categories.slice(midpoint);

    return (
        <div className={classes.body}>
            <Navigation bgColor="#141414" home={true} />
            <section id="home">
                <Banner />
            </section>
            <div className={classes.grid}>
                {row1.map((category) => (
                    <button
                        key={category.id}
                        className={`${classes.button} ${
                            activeCategory === category.id ? classes.active : ""
                        }`}
                        onClick={() => setActiveCategory(category.id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
            <div className={classes.grid}>
                {row2.map((category) => (
                    <button
                        key={category.id}
                        className={`${classes.button} ${
                            activeCategory === category.id ? classes.active : ""
                        }`}
                        onClick={() => setActiveCategory(category.id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
            <section id={activeCategory} className={classes.category}>
                {categories.find((cat) => cat.id === activeCategory)?.component}
            </section>
            <Footer pad={true} bgColor="#BA9871" />
        </div>
    );
}

export default Home;
