import React, { useState } from "react";
import VisibilitySensor from "react-visibility-sensor";

import ProfessionalGame from "./ProfessionalGame";
import classes from "./ProfessionalWork.module.css";

const DATA = [
	{
		id: "p1",
		title: "The Handbook",
		description: <div>
			<p>A medieval fantasy RPG set on an island under peculiar circumstances. You find a magical book on the ground and it falls upon you to save the small town.</p>
			<p>A game that focuses on exploration, giving you ample rewards for finding characters and completing their quests.</p>
			<p>You follow the narrative arc to uncover more of the mysteries of the island, while constantly fighting enemies in the world by wielding an arsenal of spells.</p>
		</div>,
		widget: <iframe src="https://store.steampowered.com/widget/1637520/" frameBorder="0" width="700" height="190"></iframe>,
		image: "./img/The Handbook/thehandbook.png",
		subpage: "/thehandbook"
	}
]

function ProfessionalWork() {
	const [inProp, setInProp] = useState(false);

	const handleChange = (visible) => {
		if (!inProp) {
			setInProp(visible);
		}
	};

	return (
		<div className={classes.games}>
			<h1 className={classes.title}>Indie Game Releases</h1>
			{DATA.map((item, i) =>
				<VisibilitySensor onChange={handleChange} partialVisibility>
					<div className={inProp ? "end" : "start"} style={{"--dir": (i % 2 ? 1 : -1)}}>
						<ProfessionalGame key={item.key} title={item.title} description={item.description} widget={item.widget} image={item.image} subpage={item.subpage} />
					</div>
				</VisibilitySensor>
			)}
		</div>
	);
}

export default ProfessionalWork;