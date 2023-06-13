import OtherReleasedGame from "./OtherReleasedGame";
import React, { useState } from "react";
import { CSSTransition } from "react-transition-group";
import VisibilitySensor from "react-visibility-sensor";

const DATA = [
	{
		id: "o1",
		title: "The Sip of Life",
		description: <div>
			<p>Use an arsenal of classic beat them up moves in a retro, synthwave game based on romanian mythology.</p>
			<p>Battle waves of enemies and go through a series of boss fights where you face Ielele.</p>
		</div>,
		widget: <iframe frameborder="0"
			src="https://itch.io/embed/1728415?linkback=true&amp;bg_color=1c1c1c&amp;fg_color=00e45f&amp;link_color=88e7f6&amp;border_color=258484"
			width="552" height="167"><a href="https://zeyt8.itch.io/the-sip-of-life">The Sip of Life by
				Zeyt8, TheDarkVoice</a></iframe>,
		image: "../img/The Sip of Life/splash.png",
		subpage: "/thesipoflife"
	}
]

function OtherReleases() {
	const [inProp, setInProp] = useState(false);

	const handleChange = (visible) => {
		if (!inProp) {
			setInProp(visible);
		}
	};

	return (
		<div className="container pt-3 collection">
			<h1 className="text-center">Other Game Releases</h1>
			{DATA.map(item =>
				<VisibilitySensor onChange={handleChange} partialVisibility>
					<CSSTransition in={inProp} timeout={1000} classNames="myNode">
							<OtherReleasedGame key={item.key} title={item.title} description={item.description} widget={item.widget} image={item.image} subpage={item.subpage} />
					</CSSTransition>
				</VisibilitySensor>
			)}
		</div>
	);
}

export default OtherReleases;