import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Jocul cu Urși",
    bgColor: "#199c78",
    bgImage: "url('../img/Jocul cu Ursi/header.png')",
    bgColor2: "#20ffc1",
    bgColor3: "#1DCE9D",
    title: "Global Game Jam Next 2019",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameBorder="0"
        src="https://itch.io/embed/1412392?linkback=true&amp;bg_color=35b894&amp;fg_color=222222&amp;link_color=fa5c5c&amp;border_color=20ffc1"
        width="552"
        height="167"
        allowFullScreen
        title="Jocul cu Ursi"
        ></iframe>
}
const MEDIA = [
    {
        url: "../img/Jocul cu Ursi/1.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/2.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/3.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/4.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/5.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/6.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/7.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/8.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/9.png",
        video: false
    },
    {
        url: "../img/Jocul cu Ursi/10.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
			Jocul cu Urși ("The Game with Bears") is a comically bad game where you play as an unnamed superhero.
		</p>
		<p style={{ color: DATA.textColor }}>
			You must use the only super power you have, lifting things up at the cost of making a lot of noise to reach the end of the level.
		</p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            This project was part of the event "Global Game Jam Next 2019". It was a smaller scale jam. It was 5 days
            long but we only worked during the day, from 10 to 16. I was one of the 2 programmers and I also worked on
            the sprites.
        </p>
        <p style={{ color: DATA.textColor }}>
            We were 4 people in the team, but we found ourselves with no artist. Because of that we decided to make a
            game that is comically bad.
        </p>
        <p style={{ color: DATA.textColor }}>
            We tailored the experience to be as badly made as posible, but on purpose, from the assets to the sound
            design, and even how the code works.
        </p>
        <p style={{ color: DATA.textColor }}>
            At the end of the event we held a presentation of our game and I can say that our objective was fullfilled.
            The audience was in tears from laughing when we were playing the game and we got praise saying that we
            nailed making a game that is bad on purpose.
        </p>
    </div>
}

function JoculCuUrsi() {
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

export default JoculCuUrsi;