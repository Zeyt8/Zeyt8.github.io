
import ProjectCollection from "./ProjectCollection";
import classes from "./Projects.module.css";

const DATA = [
    {
        title: "Amorfos Console & Framework",
        subtitle: "",
        description: "A game console built from scratch and a framework to make games for it.",
        image: "./img/Amorfos Console/1.png",
        subpage: "https://github.com/Zeyt8/Amorfos-Console",
        engine: "Arduino"
    },
    {
        title: "Chess++",
        subtitle: "",
        description: "3 man chess with army building and more tactical choices. Choose your army composition and clash with 2 other players on a circular battlefield.",
        image: "./img/Chess++/1.png",
        subpage: "/chesspp",
        engine: "Unreal Engine"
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