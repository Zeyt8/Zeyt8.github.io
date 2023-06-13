import { Accordion, Container, Row } from 'react-bootstrap';

import SectionCard from './SectionCard';
import ProjectCollection from './ProjectCollection';
import ContextAwareToggle from './ContextAwareToggle';

const GAMEJAMS_DATA = [
    {
        title: "Root Rot",
        subtitle: "-Global Game Jam 2023-",
        description: "Grow your roots and swing, shoot and slam enemies in a fast-paced action game similar to a hack-and-slash.",
        image: "../img/Root Rot/1.png",
        subpage: "/rootrot",
        engine: "Unity Engine"
    },
    {
        title: "Snails in Peril",
        subtitle: "-Week Sauce (Apr 2022)-",
        description: "Stealth, puzzle game where you play as 2 snails that must find a way out of the dangerous part of the forest.",
        image: "../img/Snailz/8.png",
        subpage: "/snailsinperil",
        engine: "Unreal Engine"
    },
    {
        title: "Privacy",
        subtitle: "-Jam de casă 2020-",
        description: "Hack your way in a computer to retreive precious information. You only have a limited time, so be careful.",
        image: "../img/Privacy/1.png",
        subpage: "/privacy",
        engine: "Unity Engine"
    },
    {
        title: "Module Wreck",
        subtitle: "-Global Game Jam 2020-",
        description: "Local co-op space adventure. Repair your ship while fighting enemies and manuvering through an asteroid cluster.",
        image: "../img/Module Wreck/1.png",
        subpage: "/modulewreck",
        engine: "Unity Engine"
    },
    {
        title: "Jocul cu Urși",
        subtitle: "-Global Game Jam Next 2019-",
        description: "A comically bad game. What happens when you combine inconvenient superpowers with a world full of bears.",
        image: "../img/Jocul cu Ursi/1.png",
        subpage: "/joculcuursi",
        engine: "Unity Engine"
    },
    {
        title: "NEET Rush",
        subtitle: "-Global Game Jam 2019-",
        description: "2D sidescroller about Home. You are a NEET that tries to avoid human interaction at all costs.",
        image: "../img/NEET Rush/1.png",
        subpage: "/neetrush",
        engine: "Unity Engine"
    }
]

const TEAMGAMES_DATA = [
    {
        title: "Techtonic",
        subtitle: "-Gameccelerator 2019-",
        description: "3D 2-player LAN co-op puzzle/shooter set in a steampunk universe. Play as a father and a drone as they try to escape the underground they are trapped in.",
        image: "../img/Techtonic/3.png",
        subpage: "/techtonic",
        engine: "Unity Engine"
    },
    {
        title: "Attack on Bastille",
        subtitle: "",
        description: "Tower defence set in the french revolution. Try to defend bastille from the hordes of revolutionary citizens.",
        image: "../img/Attack on Bastille/1.png",
        subpage: "/attackonbastille",
        engine: "Unity Engine"
    }
]

const SOLOPROJECTS_DATA = [
    {
        title: "Chess++",
        subtitle: "",
        description: "3 man chess with army building and more tactical choices. Choose your army composition and clash with 2 other players on a circular battlefield.",
        image: "../img/Chess++/1.png",
        subpage: "/chesspp",
        engine: "Unreal Engine"
    }
]

const DATA = [
    {
        id: "0",
        title: "Game Jams",
        description: "Collection of Game Jam projects",
        image: "../img/global_game_jam.jpeg",
        data: GAMEJAMS_DATA
    },
    {
        id: "1",
        title: "Team Projects",
        description: "Collection of small games I have done within a team",
        image: "../img/Techtonic/9.png",
        data: TEAMGAMES_DATA
    },
    {
        id: "2",
        title: "Prototypes",
        description: "Collection of small solo game project prototypes",
        image: "../img/background.jpg",
        data: SOLOPROJECTS_DATA
    }
]

function Projects() {
    return (
        <div>
            <Container className="pt-4"></Container>
            <Container className="pt-3">
                <h1 className="text-center" style={{ '--fromSide': 1 }}>Projects</h1>
                <Accordion defaultActiveKey="0">
                    <Row>
                        {DATA.map(item =>
                            <ContextAwareToggle eventKey={item.id}>
                                <SectionCard title={item.title} description={item.description} image={item.image} />
                            </ContextAwareToggle>)}
                    </Row>
                    <Container className="pt-3">
                        {DATA.map(item =>
                            <Accordion.Collapse eventKey={item.id}>
                                <ProjectCollection data={item.data} />
                            </Accordion.Collapse>)}
                    </Container>
                </Accordion>
            </Container>
        </div>
    );
}

export default Projects;