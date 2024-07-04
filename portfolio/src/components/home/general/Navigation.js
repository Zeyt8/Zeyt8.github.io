import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithubSquare, faItchIo, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { NavHashLink } from 'react-router-hash-link';

import classes from "./Navigation.module.css";

function Navigation(props) {
	const [isNavCollapsed, setIsNavCollapsed] = useState(true);

	useEffect(() => {
		const handleScroll = (event) => {
			var top = window.scrollY;
			if (top >= 100) {
				setIsNavCollapsed(false);
			}
			else {
				setIsNavCollapsed(true);
			}
		};
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return (
		<nav className={classes.navBar + " " + (isNavCollapsed ? classes.hidden : "")} style={{"--bgColor":props.bgColor}}>
			<Link to="/" className={classes.home}>Home</Link>
			<div className={classes.socialIconsSmaller}>
				<a href="https://github.com/Zeyt8">
					<FontAwesomeIcon icon={faGithubSquare} className={classes.lighter} />
				</a>
				<a href="https://www.linkedin.com/in/bogdan-foca-520a3113a/">
					<FontAwesomeIcon icon={faLinkedin} className={classes.lighter} />
				</a>
				<a href="https://zeyt8.itch.io/">
					<FontAwesomeIcon icon={faItchIo} className={classes.lighter} />
				</a>
			</div>
			{props.home &&
				<div className={classes.navLinks}>
					<NavHashLink to="#home" className={classes.link}>Home</NavHashLink>
					<NavHashLink to="#about" className={classes.link}>About me</NavHashLink>
					<NavHashLink to="#game-releases" className={classes.link}>Game Releases</NavHashLink>
					<NavHashLink to="#long-term-projects" className={classes.link}>Long-Term Projects</NavHashLink>
					<NavHashLink to="#other-projects" className={classes.link}>Other Projects</NavHashLink>
				</div>
			}
		</nav>
	);
}

export default Navigation;
