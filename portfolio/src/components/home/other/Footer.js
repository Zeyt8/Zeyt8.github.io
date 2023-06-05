import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithubSquare, faStackOverflow, faLinkedin } from '@fortawesome/free-brands-svg-icons';

import classes from './Footer.module.css';

function Footer() {
    return (
        <footer className={classes.footer}>
            <Container fluid>
                <div className={"mt-4 " + classes.socialIcons}>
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