import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Privacy",
    bgColor: "#141414",
    bgImage: "url('../img/Privacy/header.png')",
    bgColor2: "#141414",
    bgColor3: "#145414",
    title: "Jam de casă 2020",
    titleColor: "#149414",
    textColor: "#149414",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/757885?linkback=true&amp;bg_color=434343&amp;fg_color=149414&amp;link_color=649568&amp;border_color=141414"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/privacy">Privacy by Zeyt8, edemerzel, TheDarkVoice</a></iframe>
}
const MEDIA = [
    {
        url: "../img/Privacy/1.png",
        video: false
    },
    {
        url: "../img/Privacy/2.png",
        video: false
    },
    {
        url: "../img/Privacy/3.png",
        video: false
    },
    {
        url: "../img/Privacy/4.png",
        video: false
    },
    {
        url: "../img/Privacy/5.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            You play as a 36 year old hacker. Your task is to infiltrate your target's computer and collect information
            based on the task on hand.
            Tasks range from copying files to your USB stick to learning information about your target about which you will
            be intoregated.
		</p>
		<p style={{ color: DATA.textColor }}>
            You navigate on a computer, through its folders, looking through the files. Your time is limited though, so you
            have to be fast.
		</p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was part of the event "Jam de casă". We had 1 week to make a game based on the theme "You only
            have 5 minutes". The staff of the event played these games on a stream and all donations were donated to
            COVID19 help.
        </p>
        <p style={{ color: DATA.textColor }}>
            We made a computer based on Manjaro that you can navigate through to find files and clues. I was in charge
            of most of the programming. In that week, I recreated the linux interface, directory system, photo viewer
            and audio player inside the game. I also took care of the level creation and asset integration.
        </p>
    </div>
}

function Privacy() {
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

export default Privacy;