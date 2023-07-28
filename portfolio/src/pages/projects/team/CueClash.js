import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Cue Clash",
    bgColor: "#EDB185",
    bgImage: "url('./img/Cue Clash/2.png')",
    bgColor2: "#5AE689",
    bgColor3: "#91B974",
    title: "Cue Clash",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/2116748?linkback=true&amp;bg_color=c78b5f&amp;fg_color=222222&amp;link_color=222222&amp;border_color=5AE689"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/cue-clash">Cue Clash by Zeyt8, zsradu</a></iframe>
}
const MEDIA = [
    {
        url: "./img/Cue Clash/1.png",
        video: false
    },
    {
        url: "./img/Cue Clash/2.png",
        video: false
    },
    {
        url: "./img/Cue Clash/3.png",
        video: false
    },
    {
        url: "./img/Cue Clash/4.png",
        video: false
    },
    {
        url: "./img/Cue Clash/5.png",
        video: false
    },
    {
        url: "./img/Cue Clash/6.png",
        video: false
    },
    {
        url: "./img/Cue Clash/7.png",
        video: false
    },
    {
        url: "./img/Cue Clash/8.png",
        video: false
    },
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            A fun twist on the 8ball pool game. Inspired by chess-boxing, players take turns between pool rounds and dueling rounds.
        </p>
        <p style={{ color: DATA.textColor }}>
            Sinking balls gives you ammo for the dueling round. Each ball has different stats.
        </p>
        <p style={{ color: DATA.textColor }}>
            Players can duel using their cue as a sword, by striking, slashing and parrying. They can also use it as a gun to shoot the gained ammo.
        </p>
        <p style={{ color: DATA.textColor }}>
            Whoever deals the most damage wins the duel.
            Damage is permanent and inflicts debuffs on the player.
            The winner is the first to strike in the next pool phase.
        </p>
        <p style={{ color: DATA.textColor }}>
            Reaching the conventional pool win condition and then winning the next dueling rounds crowns you the winner.
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            I made this game together with some classmates as a project for our Software Engineering class. The purpose of the project was to learn how to do design documents, project management and Agile development.
        </p>
        <p style={{ color: DATA.textColor }}>
            I was the only one with more than basic experience in game development, so naturally I was the project manager. I came up with tasks for everyone and descriptions for what needed to be done.
            I also made sure everyone was on track and helped them with any problems they had. I did merge reviews and integrated their work into the project.
        </p>
        <p style={{ color: DATA.textColor }}>
            Programming wise, I did everything related to networking, the lobby, connections and synchronizing the game state between players. This was my first completed project using UGS.
            I also worked on the melee combat with another teammate.
        </p>
        <p style={{ color: DATA.textColor }}>
            Most of the animations are procedural. Things related to animations, lights, shaders and the scene itself were done by me aswell and it has been a great learning experience.
        </p>
    </div>,
}

function Techtonic() {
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
            development={TEXT_DATA.development} />
    );
}

export default Techtonic;