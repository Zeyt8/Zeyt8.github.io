import { Navbar, Nav } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithubSquare, faStackOverflow, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { NavHashLink } from 'react-router-hash-link';

import classes from "./Navigation.module.css";

function Navigation(props) {
	const [barShow, setBarShow] = useState(false);

	useEffect(() => {
		const handleScroll = (event) => {
			var top = window.scrollY;
			if (top >= 100) {
				setBarShow(true);
			}
			else {
				setBarShow(false);
			}
		};
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return (
		<Navbar expand="lg" fixed="top" className={barShow ? classes.navBarShow : classes.navBar} style={{"--bgColor":props.bgColor}} variant="dark">
			<div className="container-fluid">
				<Navbar.Brand ><Link to="/"  style={{ color: 'inherit', textDecoration: 'inherit' }}>Home</Link></Navbar.Brand>
				<Navbar.Toggle aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" />
				<div className={classes.socialIconsSmaller}>
					<a href="https://github.com/Zeyt8" target="_blank" rel="noopener noreferrer">
						<FontAwesomeIcon icon={faGithubSquare} className={classes.lighter} />
					</a>
					<a href="https://stackoverflow.com/users/9503377/bogdan-foca" target="_blank" rel="noopener noreferrer">
						<FontAwesomeIcon icon={faStackOverflow} className={classes.lighter} />
					</a>
					<a href="https://www.linkedin.com/in/bogdan-foca-520a3113a/" target="_blank" rel="noopener noreferrer">
						<FontAwesomeIcon icon={faLinkedin} className={classes.lighter} />
					</a>
				</div>
				{props.home &&
					<Navbar.Collapse id="navbarSupportedContent">
						<Nav className="ms-auto">
							<Nav.Link><NavHashLink to="#home" style={{color:'inherit', textDecoration:'inherit'}}>Home</NavHashLink></Nav.Link>
							<Nav.Link><NavHashLink to="#about" style={{color:'inherit', textDecoration:'inherit'}}>About me</NavHashLink></Nav.Link>
							<Nav.Link><NavHashLink to="#game-releases" style={{color:'inherit', textDecoration:'inherit'}}>Game Releases</NavHashLink></Nav.Link>
							<Nav.Link><NavHashLink to="#long-term-projects" style={{color:'inherit', textDecoration:'inherit'}}>Long-Term Projects</NavHashLink></Nav.Link>
							<Nav.Link><NavHashLink to="#other-projects" style={{color:'inherit', textDecoration:'inherit'}}>Other Projects</NavHashLink></Nav.Link>
						</Nav>
					</Navbar.Collapse>
				}
			</div>
		</Navbar>
	);
}

export default Navigation;
