import { useState } from "react";
import VisibilitySensor from "react-visibility-sensor";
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
		<div className={classes.aboutMe}>
			<h1 className={classes.title}>
				About Me
			</h1>
			<VisibilitySensor onChange={handleChange} partialVisibility>
				<div className={classes.description + " " + (inProp ? "end" : "start")} style={{"--dir": 1}}>
					<img className={classes.imageAboutPage} src={profileImage} alt="" />
					<p>
						My name is Bogdan Foca. I am a 4th year Computer Science and Engineering student, passionate about game development.
						I enjoy learning new technologies and tools and just working on stuff in general.
					</p>
					<p>
						I started making games about 7 years ago, by learning Unity.
						I found out that I like this so much that I could make games for the
						rest of my life. Since then, I have been to several events and
						started many small projects of my own and even released one game.
					</p>
					<p>
						I have experience in programming video games, both single-player
						and multiplayer. I have knowledge in other software development
						domains and lower-level and hardware stuff.
					</p>
					<p>
						Regarding game development, I have worked with Unity, Unreal Engine and OpenGL, using C# and C++.
					</p>
					<p>
						I adore everything related to programming, learning and games. I view
						programming as very complex puzzle solving and in some way as an
						art, and there is nothing I would love to do more.
					</p>
					<p>
						Currently, I am trying to get more serious about making games,
						gaining experience in a professional studio, learning increasingly
						complex stuff, and releasing my own games to the market.
					</p>
					</div>
			</VisibilitySensor>
		</div>
	);
}

export default AboutMe;
