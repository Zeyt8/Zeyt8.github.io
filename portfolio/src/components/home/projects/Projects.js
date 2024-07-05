import { useState } from 'react';
import VisibilitySensor from 'react-visibility-sensor';

import SectionCard from './SectionCard';
import GameJams from './GameJams';
import TeamProjects from './TeamProjects';
import Prototypes from './Prototypes';

import classes from './Projects.module.css';

const DATA = [
    {
        id: 1,
        title: <SectionCard title="Game Jam Projects" description="Collection of Game Jam projects" image="./img/global_game_jam.jpeg" />,
        content: <GameJams />
    },
    {
        id: 2,
        title: <SectionCard title="Team Projects" description="Collection of small games I have done within a team" image="./img/Techtonic/9.png" />,
        content: <TeamProjects />
    },
    {
        id: 3,
        title: <SectionCard title="Prototypes" description="Collection of small solo game project prototypes" image="./img/background.jpg" />,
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
        <div className={classes.section}>
            <h1 style={{textAlign: "center"}}>Other Projects</h1>
            <div className={classes.row}>
                {DATA.map((tab, i) => {
                    let delay = i * 200;
                    return <VisibilitySensor onChange={handleChange} partialVisibility>
                        <div className={classes.card + (inProp ? " end" : " start")} style={{ "--delay": `${delay}ms`, "--dir": -1 }}>
                            <div disabled={currentTab === tab.id} onClick={() => handleTabClick(tab.id)}
                                className={(currentTab === tab.id ? classes.expanded : classes.contextAwareToggle)}>
                                {tab.title}
                            </div>
                        </div>
                    </VisibilitySensor>;
                }
                )}
            </div>
            <div>
                {DATA[currentTab-1].content}
            </div>
        </div>
    );
}

export default Projects;