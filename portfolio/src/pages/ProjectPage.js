import { Container, Row, Col } from 'react-bootstrap';

import Navbar from "../components/home/general/Navigation";
import classes from "./ProjectPage.module.css";
import Footer from "../components/Footer";
import MediaGallery from '../components/projects/MediaGallery';
import { useEffect } from 'react';

function ProjectPage(props) {
	useEffect(() => {
		document.title = props.name;
		window.scrollTo({ top: 0, behavior: 'instant' });
	}, [props.name]);

	return (
		<body style={{ backgroundColor: props.bgColor }}>
			<Navbar bgColor={props.bgColor3} />
			{/* banner */}
			<section className={classes.header}>
				<div className={classes.bgImage} style={{ background: props.bgImage }} />
				<h2 className={classes.bigTitle}>{props.name}</h2>
			</section>
			{/* other */}
			<div className={classes.mainBody} style={{ backgroundColor: props.bgColor2 }}>
				{/* title, widget and photos */}
				<div className={classes.firstPart}>
					{props.image ? 
						<img src={props.image} alt="project" className={classes.floatStart} />
						:
						<div className={classes.mediaGallery}>
							<MediaGallery data={props.media} />
						</div>
					}
					<h1 className={classes.title} style={{ color: props.titleColor }}>{props.title}</h1>
					{props.widget ? props.widget : props.about}
				</div>
				{/* about */}
				{props.widget ?
					<div className={classes.section}>
						<h1 className={classes.title} style={{ color: props.titleColor }}>
							About the Game
						</h1>
						{props.about}
					</div> : null
				}
				{/* notable mechanics */}
				{props.mechanics &&
					<div className={classes.section}>
						<h1 className={classes.title} style={{ color: props.titleColor }}>Notable Mechanics</h1>
						{props.mechanics}
					</div>
				}
				{/* development */}
				<div className={classes.section}>
					<h1 className={classes.title} style={{ color: props.titleColor }}>Development</h1>
					{props.development}
				</div>
			</div>
			<Footer pad={false} bgColor={props.bgColor3} />
		</body>
	);
}

export default ProjectPage;