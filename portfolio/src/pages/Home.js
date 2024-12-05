import { useState, useEffect } from "react";

import Navigation from "../components/general/Navigation";
import Banner from "../components/general/Banner";
import AboutMe from "../components/about-me/AboutMe";
import Work from "../components/work/Work"
import { RELEASED_GAMES, LONG_PROJECTS, GAME_JAMS, OTHER_PROJECTS, HARDWARE } from "./ProjectList"
import ProjectCollection from "../components/projects/ProjectCollection";
import Art from "../components/art/Art"
import Footer from "../components/general/Footer";

import classes from "./Home.module.css";

function Home() {
    const [activeCategory, setActiveCategory] = useState("about");

    const categories = [
        { id: "about", name: "About Me", component: <AboutMe /> },
        { id: "work", name: "Work Experience", component: <Work /> },
        { id: "game-releases", name: "Game Releases", component: <ProjectCollection data={RELEASED_GAMES} /> },
        { id: "long-term-projects", name: "Long-Term Projects", component: <ProjectCollection data={LONG_PROJECTS} /> },
        { id: "game-jams", name: "Game Jams", component: <ProjectCollection data={GAME_JAMS} /> },
        { id: "other-projects", name: "Other Projects", component: <ProjectCollection data={OTHER_PROJECTS} /> },
        { id: "hardware", name: "Hardware", component: <ProjectCollection data={HARDWARE} /> },
        { id: "art", name: "Art", component: <Art /> },
    ];

    const midpoint = Math.ceil(categories.length / 2); // Determine split point
    const row1 = categories.slice(0, midpoint);
    const row2 = categories.slice(midpoint);

    return (
        <div className={classes.body}>
            <Navigation bgColor="#141414" />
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
                <div className={classes.content}>
                    {categories.find((cat) => cat.id === activeCategory)?.component}
                </div>
            </section>
            <Footer pad={true} bgColor="#BA9871" />
        </div>
    );
}

export default Home;
