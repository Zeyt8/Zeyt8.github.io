import { Container } from 'react-bootstrap';

import ProjectCollection from "./ProjectCollection";

const DATA = [
    {
        title: "Cue Clash",
        subtitle: "",
        description: "Pool, FPS and dueling combined in a casual game. Take turns between strinkg balls on the table and fighting your opponent.",
        image: "./img/Cue Clash/4.png",
        subpage: "/cueclash",
        engine: "Unity Engine"
    },
    {
        title: "Techtonic",
        subtitle: "-Gameccelerator 2019-",
        description: "3D 2-player LAN co-op puzzle/shooter set in a steampunk universe. Play as a father and a drone as they try to escape the underground they are trapped in.",
        image: "./img/Techtonic/3.png",
        subpage: "/techtonic",
        engine: "Unity Engine"
    },
    {
        title: "Attack on Bastille",
        subtitle: "",
        description: "Tower defence set in the french revolution. Try to defend bastille from the hordes of revolutionary citizens.",
        image: "./img/Attack on Bastille/1.png",
        subpage: "/attackonbastille",
        engine: "Unity Engine"
    }
]

function GameJams() {
    return (
        <Container className="pt-3">
            <ProjectCollection data={DATA} />
        </Container>
    );
}

export default GameJams;