import { Container, Row, Col } from 'react-bootstrap';

import NavbarProject from "../components/projects/NavbarProject";
import classes from "./ProjectPage.module.css";
import Footer from "../components/Footer";
import MediaGallery from '../components/projects/MediaGallery';

function ProjectPage(props) {
	return (
		<body style={{ backgroundColor: props.bgColor }}>
			<NavbarProject bgColor={props.bgColor3} />
			{/* banner */}
			<section className={classes.bgImage} style={{ '--bg-image': props.bgImage }}>
				<Container fluid>
					<Row>
						<Col lg={12} md={12} sm={12} xs={12} className={classes.bigText}>
							<h2 className={classes.bigTitle}>{props.name}</h2>
						</Col>
					</Row>
				</Container>
			</section>
			{/* other */}
			<Container style={{ backgroundColor: props.bgColor2 }}>
				<Container className="pt-3" />
				{/* title, widget and photos */}
				<Container className="pt-3">
					<div class="text-wrap">
						{props.image ? 
							<img src={props.image} alt="project" className="float-start" style={{ paddingRight: "20px", paddingTop: "15px" }} />
							:
							<Col lg={5}>
								<Container fluid className="float-start">
									<MediaGallery data={props.media} />
								</Container>
							</Col>
						}
					</div>
					<h1 className="text-lg-start" style={{ fontSize: '3rem', paddingBottom: '5px', color: props.titleColor }}>{props.title}</h1>
					{props.widget ? props.widget : props.about}
				</Container>
				{/* about */}
				{props.widget ?
					<Container className="mt-3 pt-3" style={{ clear: 'both' }}>
						<h1 className="text-lg-start" style={{ fontSize: '3rem', paddingBottom: '5px', color: props.titleColor }}>
							About the Game
						</h1>
						{props.about}
					</Container> : null
				}
				{/* notable mechanics */}
				{props.mechanics &&
					<Container className="mt-3 pt-3" style={{ clear: 'both' }}>
						<Row>
							<h1 class="text-lg-start" style={{ fontSize: "3rem", paddingBottom: "5px", color: props.titleColor }}>Notable Mechanics</h1>
							{props.mechanics}
						</Row>
					</Container>
				}
				{/* development */}
				<Container className="mt-3 pt-3" style={{ clear: 'both' }}>
					<Row>
						<h1 class="text-lg-start" style={{ fontSize: "3rem", paddingBottom: "5px", color: props.titleColor }}>Development</h1>
						{props.development}
					</Row>
				</Container>
				<Container className="pt-3" />
			</Container>
			<Footer pad={false} bgColor={props.bgColor3} />
		</body>
	);
}

export default ProjectPage;