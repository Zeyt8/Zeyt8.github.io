import { Container } from 'react-bootstrap';
import { useState } from 'react';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import { CSSTransition } from 'react-transition-group';
import VisibilitySensor from 'react-visibility-sensor';

import SectionCard from './SectionCard';
import GameJams from './GameJams';
import TeamProjects from './TeamProjects';
import Prototypes from './Prototypes';

import classes from './Projects.module.css';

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
    const [inProp, setInProp] = useState(false);

    const handleChange = (visible) => {
        if (!inProp) {
            setInProp(visible);
        }
    };

    const [currentTab, setCurrentTab] = useState(1);

    function handleTabClick(id) {
        setCurrentTab(id);
    }

    return (
        <Container className="pt-3">
            <h1 className="text-center">Projects</h1>
            <div>
                <Row>
                    {DATA.map((tab, i) => {
                        let delay = i * 200;
                        return <VisibilitySensor onChange={handleChange} partialVisibility>
                            <CSSTransition in={inProp} timeout={1000 + delay} classNames="myNode">
                                <Col lg={4} className="mt-4 pt-4" style={{ "--delay": `${delay}ms` }}>
                                    <div disabled={currentTab === tab.id} onClick={() => handleTabClick(tab.id)}
                                        className={(currentTab === tab.id ? classes.expanded : classes.contextAwareToggle)}>
                                        {tab.title}
                                    </div>
                                </Col>
                            </CSSTransition>
                        </VisibilitySensor>;
                    }
                    )}
                </Row>
                <div>
                    {DATA.map((tab) =>
                        <div>
                            {currentTab === tab.id && tab.content}
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
}

export default Projects;