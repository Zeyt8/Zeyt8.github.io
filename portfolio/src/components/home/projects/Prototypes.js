import { Container } from 'react-bootstrap';

import ProjectCollection from "./ProjectCollection";

const DATA = [
    {
        title: "Chess++",
        subtitle: "",
        description: "3 man chess with army building and more tactical choices. Choose your army composition and clash with 2 other players on a circular battlefield.",
        image: "../img/Chess++/1.png",
        subpage: "/chesspp",
        engine: "Unreal Engine"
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