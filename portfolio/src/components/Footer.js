import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithubSquare, faStackOverflow, faLinkedin } from '@fortawesome/free-brands-svg-icons';

import classes from './Footer.module.css';

function Footer(props) {
    return (
        <footer className={classes.footer} style={{ backgroundColor: props.bgColor }}>
            <Container fluid>
                <div className={classes.socialIcons + (props.pad ? " mt-4" : "")}>
                    <a href="https://github.com/Zeyt8" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faGithubSquare} className={classes.fab} />
                    </a>
                    <a href="https://stackoverflow.com/users/9503377/bogdan-foca" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faStackOverflow} className={classes.fab} />
                    </a>
                    <a href="https://www.linkedin.com/in/bogdan-foca-520a3113a/" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faLinkedin} className={classes.fab} />
                    </a>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;