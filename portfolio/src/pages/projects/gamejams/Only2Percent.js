import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Only 2 Percent of People Can Finish This?!",
    bgColor: "#4DFF42",
    bgImage: "url('./img/Root Rot/header.png')",
    bgColor2: "#2f2f2f",
    bgColor3: "#3E9739",
    title: "Thinky Puzzle Game Jam 3",
    titleColor: "#ffffff",
    textColor: "#ffffff",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/2142308?bg_color=28da1d&amp;fg_color=ffffff&amp;link_color=fa5c5c&amp;border_color=2f2f2f"
        width="552" height="167">
        <a href="https://zeyt8.itch.io/chalk-and-cheese">Only 2% of People Can Finish This?! by Zeyt8, blueTimber, Andrei Tache, TheDarkVoice</a></iframe>,
}
const MEDIA = [

]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            Embark on a mind-bending adventure that will put your intellectual prowess to the test, while immersing yourself in a world of uproarious comedy, in this captivating and exhilarating puzzler!
		</p>
        <p style={{ color: DATA.textColor }}>
            With five distinct and intricately designed levels awaiting your exploration, each one packed with its own ingenious puzzles, this game promises an experience like no other.
            From unraveling mind-bending riddles to navigating through a maze of perplexing conundrums, every level presents a unique challenge that demands your utmost attention and problem-solving skills.
		</p>
        <p style={{ color: DATA.textColor }}>
            As you progress through this comedic journey, you'll not only exercise your intellect but also find yourself captivated by the unfolding narrative.
        </p>
        <p style={{ color: DATA.textColor }}>
            So, ready your wits, don your thinking cap, and get ready to embark on an unforgettable adventure brimming with laughter, discovery, and mind-boggling challenges.
            Can you conquer each level and unravel the enigma that binds this comedic puzzler? The stage is set, and the narrator eagerly awaits your arrival.
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            Only 2 percent
        </p>
    </div>
}

function Only2Percent() {
    return (
        <ProjectPage
            name={DATA.name}
            bgColor={DATA.bgColor}
            bgImage={DATA.bgImage}
            bgColor2={DATA.bgColor2}
            bgColor3={DATA.bgColor3}
            title={DATA.title}
            titleColor={DATA.titleColor}
            textColor={DATA.textColor}
            widget={DATA.widget}
            media={MEDIA}
            about={TEXT_DATA.about}
            development={TEXT_DATA.development}/>
    );
}

export default Only2Percent;