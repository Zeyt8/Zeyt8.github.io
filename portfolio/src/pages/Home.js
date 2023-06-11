import Navigation from "../components/home/general/Navigation";
import Banner from "../components/home/general/Banner";
import AboutMe from "../components/home/about-me/AboutMe";
import ProfessionalWork from "../components/home/professional-work/ProfessionalWork";
import OtherReleases from "../components/home/other-releases/OtherReleases";
import Footer from "../components/Footer";

import classes from "./Home.module.css";
import Tabs from "../components/Tabs";
import GameJams from "../components/home/projects/GameJams";
import TeamProjects from "../components/home/projects/TeamProjects";
import Prototypes from "../components/home/projects/Prototypes";

const tabs = [
    {
        id: 1,
        tabTitle: 'About Me',
        content: <AboutMe />
    },
    {
        id: 2,
        tabTitle: 'Proffesional Work',
        content: <ProfessionalWork />
    },
    {
        id: 3,
        tabTitle: 'Other Releases',
        content: <OtherReleases />
    },
    {
        id: 4,
        tabTitle: 'Game Jams',
        content: <GameJams />
    },
    {
        id: 5,
        tabTitle: 'Team Projects',
        content: <TeamProjects />
    },
    {
        id: 6,
        tabTitle: 'Prototypes',
        content: <Prototypes />
    }
];

function Home() {
    return (
        <body className={classes.body}>
            <Navigation bgColor="#252525" />
            <section id="home"><Banner /></section>
            <Tabs tabs={tabs} />
            <Footer pad={true} bgColor="#BA9871" />
        </body>
    );
}

export default Home;
