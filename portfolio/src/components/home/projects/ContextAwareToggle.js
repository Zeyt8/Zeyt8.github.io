import { useContext } from 'react';
import AccordionContext from 'react-bootstrap/AccordionContext';
import { useAccordionButton } from 'react-bootstrap/AccordionButton';
import { Col } from 'react-bootstrap';

import classes from './ContextAwareToggle.module.css';

function ContextAwareToggle({ children, eventKey, callback }) {
    const { activeEventKey } = useContext(AccordionContext);

    const decoratedOnClick = useAccordionButton(
        eventKey,
        () => callback && callback(eventKey),
    );

    const isCurrentEventKey = activeEventKey === eventKey;

    return (
        <Col lg={4} className="mt-4 pt-4" style={{ '--order': 1, '--fromSide': -1 }}>
            <div onClick={decoratedOnClick} className={(isCurrentEventKey ? classes.expanded : classes.contextAwareToggle)}>
                {children}
            </div>
        </Col>
    );
}

export default ContextAwareToggle;