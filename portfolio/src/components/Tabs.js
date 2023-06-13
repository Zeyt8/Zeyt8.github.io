import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

import classes from './Tabs.module.css';

function Tabs(props) {
    const [currentTab, setCurrentTab] = useState(1);

    function handleTabClick(id) {
        setCurrentTab(id);
    }

    return (
        <Container>
            <Row>
                {props.tabs.map((tab) => 
                    <Col lg={4} className="mt-4 pt-4">
                        <div disabled={currentTab === tab.id} onClick={() => handleTabClick(tab.id)}
                            className={(currentTab === tab.id ? classes.expanded : classes.contextAwareToggle)}>
                            {tab.title}
                        </div>
                    </Col>
                )}
            </Row>
            <div>
                {props.tabs.map((tab) =>
                    <div>
                        {currentTab === tab.id && tab.content}
                    </div>
                )}
            </div>
        </Container>
    );
}

export default Tabs;