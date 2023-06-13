import React, { useState } from "react";
import { CSSTransition } from "react-transition-group";
import VisibilitySensor from "react-visibility-sensor";

import ProfessionalGame from "./ProfessionalGame";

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
		image: "../img/The Handbook/thehandbook.png",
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
		<div className="container pt-3">
			<h1 className="text-center">Professional Work</h1>
			{DATA.map(item =>
				<VisibilitySensor onChange={handleChange} partialVisibility>
					<CSSTransition in={inProp} timeout={1000} classNames="myNode">
						<ProfessionalGame key={item.key} title={item.title} description={item.description} widget={item.widget} image={item.image} subpage={item.subpage} />
					</CSSTransition>
				</VisibilitySensor>
			)}
		</div>
	);
}

export default ProfessionalWork;