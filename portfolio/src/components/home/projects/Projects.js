import { Container } from 'react-bootstrap';

import SectionCard from './SectionCard';
import GameJams from './GameJams';
import TeamProjects from './TeamProjects';
import Prototypes from './Prototypes';
import Tabs from '../../Tabs';

const DATA = [
    {
        id: 1,
        title: <SectionCard title="Game Jam Projects" description="Collection of Game Jam projects" image="../img/global_game_jam.jpeg" />,
        content: <GameJams />
    },
    {
        id: 2,
        title: <SectionCard title="Team Projects" description="Collection of small games I have done within a team" image="../img/Techtonic/9.png" />,
        content: <TeamProjects />
    },
    {
        id: 3,
        title: <SectionCard title="Prototypes" description="Collection of small solo game project prototypes" image="../img/background.jpg" />,
        content: <Prototypes />
    }
]

function Projects() {
    return (
        <div>
            <Container className="pt-4"></Container>
            <Container className="pt-3">
                <h1 className="text-center">Projects</h1>
                <Tabs tabs={DATA} />
            </Container>
        </div>
    );
}

export default Projects;