import OtherReleasedGame from "./OtherReleasedGame";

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
	return (
		<div>
			<div className="container pt-4"></div>
			<div className="container pt-3 collection">
				<h1 className="text-center hidden collection" style={{ '--fromSide': '1' }}>Other Game Releases</h1>
				{DATA.map(item => <OtherReleasedGame key={item.key} title={item.title} description={item.description} widget={item.widget} image={item.image} subpage={item.subpage} />)}
			</div>
		</div>
	);
}

export default OtherReleases;