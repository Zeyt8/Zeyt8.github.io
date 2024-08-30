import ProjectCollection from './ProjectCollection';
import classes from './Projects.module.css';

const DATA = [
    {
        title: "DON'T SHAKE THE BABIES\n(Game Jam Version)",
        subtitle: "-Global Game Jam 2024-",
        description: "An ironic/humorous first person shooter where you have to combine babies into a bigger baby, shake them to trigger their fuse and throw them at enemies/walls.",
        image: "./img/DontShakeTheBabies/1.png",
        subpage: "https://zeyt8.itch.io/dont-shake-the-babies",
        engine: "Unity Engine"
    },
    {
        title: "Only 2% of People Can Finish This?!",
        subtitle: "-Thinky Puzzle Game Jam 3-",
        description: "Comedic and satirical puzzle game. You take part in a number of experiments testing your intellectual prowess while being mocked by the narrator.",
        image: "./img/Only2Percent/6.png",
        subpage: "/only2percent",
        engine: "Unity Engine"
    },
    {
        title: "Root Rot",
        subtitle: "-Global Game Jam 2023-",
        description: "Grow your roots and swing, shoot and slam enemies in a fast-paced action game similar to a hack-and-slash.",
        image: "./img/Root Rot/1.png",
        subpage: "/rootrot",
        engine: "Unity Engine"
    },
    {
        title: "Snails in Peril",
        subtitle: "-Week Sauce (Apr 2022)-",
        description: "Stealth, puzzle game where you play as 2 snails that must find a way out of the dangerous part of the forest.",
        image: "./img/Snailz/8.png",
        subpage: "/snailsinperil",
        engine: "Unreal Engine"
    },
    {
        title: "Privacy",
        subtitle: "-Jam de casă 2020-",
        description: "Hack your way in a computer to retreive precious information. You only have a limited time, so be careful.",
        image: "./img/Privacy/1.png",
        subpage: "/privacy",
        engine: "Unity Engine"
    },
    {
        title: "Module Wreck",
        subtitle: "-Global Game Jam 2020-",
        description: "Local co-op space adventure. Repair your ship while fighting enemies and manuvering through an asteroid cluster.",
        image: "./img/Module Wreck/1.png",
        subpage: "/modulewreck",
        engine: "Unity Engine"
    },
    {
        title: "Jocul cu Urși",
        subtitle: "-Global Game Jam Next 2019-",
        description: "A comically bad game. What happens when you combine inconvenient superpowers with a world full of bears.",
        image: "./img/Jocul cu Ursi/1.png",
        subpage: "/joculcuursi",
        engine: "Unity Engine"
    },
    {
        title: "NEET Rush",
        subtitle: "-Global Game Jam 2019-",
        description: "2D sidescroller about Home. You are a NEET that tries to avoid human interaction at all costs.",
        image: "./img/NEET Rush/1.png",
        subpage: "/neetrush",
        engine: "Unity Engine"
    }
]

function GameJams() {
    return (
        <div className={classes.container}>
            <ProjectCollection data={DATA} />
        </div>
    );
}

export default GameJams;