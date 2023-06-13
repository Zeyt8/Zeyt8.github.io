import { Container, Row, Col, Image } from "react-bootstrap";
import { useState } from "react";
import VisibilitySensor from "react-visibility-sensor";
import { CSSTransition } from "react-transition-group";
import profileImage from "../../../img/profile.jpg";
import classes from "./AboutMe.module.css";

function AboutMe() {
	const [inProp, setInProp] = useState(false);

	const handleChange = (visible) => {
		if (!inProp) {
			setInProp(visible);
		}
	};

	return (
		<Container className="pt-3">
			<h1 className="text-center">
				About Me
			</h1>
			<VisibilitySensor onChange={handleChange} partialVisibility>
				<CSSTransition in={inProp} timeout={1000} classNames="myNode">
					<Row className="mt-4 pt-4">
						<Col className="text-wrap">
							<Image
								className={"float-start " + classes.imageAboutPage}
								src={profileImage}
								alt=""
							/>
							<p>
								My name is Bogdan Foca. I am currently a 3rd-year Computer Science
								student at UPB and a passionate programmer and game developer in
								my free time. I am always eager to expand my programming skills
								and learn new tools and technologies.
							</p>
							<p>
								I had my first taste of programming when I was in 7th grade when a
								friend came to me and proposed we learned how to make our own
								games. We both liked games a lot since we were little, so we began
								learning. We started by making small games in C.
							</p>
							<p>
								9th grade marked the beginning of me actually programming. I
								started learning Unity. From then on, I only got better, and I
								found out that I like this so much that I could make games for the
								rest of my life. Since then, I have been to several events and
								started many small projects of my own and even released one game.
							</p>
							<h3>Skills</h3>
							<p>
								I have experience in programming video games, both single-player
								and multiplayer. I have knowledge in other software development
								domains and lower-level stuff.
							</p>
							<Row>
								<ul>
									<li>Programming: C#, C++, C, Java, Python</li>
									<li>Tools: Unity Engine, Unreal Engine, Git, Docker, AWS S3</li>
									<li>
										Miscellaneous: Game Design, Teaching, Photoshop, Blender
									</li>
									<li>Languages: Romanian, English, French</li>
								</ul>
							</Row>
							<p>
								I adore everything related to programming and learning. I view
								programming as very complex puzzle solving and in some way as an
								art, and there is nothing I would love to do more.
							</p>
							<p>
								Currently, I am trying to get more serious about making games,
								gaining experience in a professional studio, learning increasingly
								complex stuff, and releasing my own games to the market. My dream
								would be to have my own indie studio.
							</p>
						</Col>
					</Row>
				</CSSTransition>
			</VisibilitySensor>
		</Container>
	);
}

export default AboutMe;
