import OtherReleasedGame from "./OtherReleasedGame";
import React, { useState } from "react";
import VisibilitySensor from "react-visibility-sensor";
import classes from "./OtherReleases.module.css";
import Pdf from "../../../Cats_of_Floof_and_Magic.pdf";

const DATA = [
	{
		id: "o2",
		title: "Cats of Floof and Magic",
		description: <div>
			<p>Thesis for my bachelor studies. A multiplayer PvP strategy game inspired by HoMM.</p>
			<p>Players explore a cartoony hex map, build structures and recruit units to form synergistic armies. The game focuses on short, engaging turns and strategic unit compositions.</p>
			<p>Key resources are collected to produce buildings and units, while leaders guide armies through various encounters. Encounters occur on procedurally generated battle maps, spanning multiple world turns. The primary objective is to defeat your opponent by eliminating their leaders.</p>
		</div>,
		widget: <div></div>,
		image: "./img/Cats/splash.png",
		subpage: "",
		pdfFile: Pdf,
		engine: "Unity Engine",
		multiplayer: true
	},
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
		image: "./img/The Sip of Life/splash.png",
		subpage: "/thesipoflife",
		engine: "Unity Engine"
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
		<div className={classes.games}>
			<h1 className={classes.title}>Long-Term Projects</h1>
			{DATA.map((item, i) =>
				<VisibilitySensor onChange={handleChange} partialVisibility>
					<div className={inProp ? "end" : "start"} style={{"--dir": (i % 2 ? -1 : 1)}}>
						<OtherReleasedGame key={item.key} title={item.title} description={item.description} widget={item.widget} image={item.image} subpage={item.subpage} dir={i % 2} pdfFile={item.pdfFile} engine={item.engine} multiplayer={item.multiplayer} />
					</div>
				</VisibilitySensor>
			)}
		</div>
	);
}

export default OtherReleases;