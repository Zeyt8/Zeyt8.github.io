import ProjectPage from "../../ProjectPage";

const DATA = {
    name: "Techtonic",
    bgColor: "#eeeeee",
    bgImage: "url('../img/Techtonic/header.png')",
    bgColor2: "#FFF6EA",
    bgColor3: "#BA9871",
    title: "Gameccelerator 2019",
    titleColor: "#222222",
    textColor: "#222222",
    widget: <iframe frameborder="0"
        src="https://itch.io/embed/993873?linkback=true"
        width="552"
        height="167"><a href="https://zeyt8.itch.io/techtonic">Techtonic by Zeyt8</a></iframe>
}
const MEDIA = [
    {
        url: "../img/Techtonic/1.png",
        video: false
    },
    {
        url: "../img/Techtonic/2.png",
        video: false
    },
    {
        url: "../img/Techtonic/3.png",
        video: false
    },
    {
        url: "../img/Techtonic/4.png",
        video: false
    },
    {
        url: "../img/Techtonic/5.png",
        video: false
    },
    {
        url: "../img/Techtonic/6.png",
        video: false
    },
    {
        url: "../img/Techtonic/7.png",
        video: false
    },
    {
        url: "../img/Techtonic/8.png",
        video: false
    },
    {
        url: "../img/Techtonic/9.png",
        video: false
    },
    {
        url: "../img/Techtonic/10.png",
        video: false
    },
    {
        url: "../img/Techtonic/11.png",
        video: false
    }
]
const TEXT_DATA = {
    about: <div>
        <p style={{ color: DATA.textColor }}>
            The game is a 3D 2-player LAN co-op puzzle/shooter where 2 players take control of a father and a drone that try
            to escape the underground they are in.
        </p>
        <p style={{ color: DATA.textColor }}>
            The action takes place in an underground steampunk city. Suddenly the earth shakes, you pick up your weapon and
            together with your drone you go explore to see what happened.
        </p>
        <p style={{ color: DATA.textColor }}>
            The place is swarming with hostile soldiers and you need to fight them while solving puzzles to progress through
            the level. Most things you do require cooperation.
        </p>
        <p style={{ color: DATA.textColor }}>
            The father deals the damage, but the drone is small and can reach remote places. All your abilities interact
            with the enviroment, so don't hesitate to try. At last, your abilities also pair up to make unique effects.
        </p>
        <p style={{ color: DATA.textColor }}>
            At the end of the cave, right before you make your exit, you are greeted by a big robot. Let the boss fight begin!
        </p>
    </div>,
    development: <div>
        <p style={{ color: DATA.textColor }}>
            The project was made for Gameccelerator 2019, a competition for an internship at Ubisoft Bucharest. I worked
            as the sole programmer.
        </p>
        <p style={{ color: DATA.textColor }}>
            I expanded my programming skills vastly while I was working on this project. I learned how to do networking
            using Unity HLAPI, syncronizing 2 players on LAN, their interaction with each other and various AI enemies.
            I worked close to the artist in programming IKs for our characters and I made research on rotations and
            quaternions.
        </p>
        <p style={{ color: DATA.textColor }}>
            The development took place for 4 months, full of work. I gained experience in building a 3d game, using
            networking APIs, IKs and making cinematics.
        </p>
    </div>,
    mechanics: <div>
        <p style={{ color: DATA.textColor }}>
            - The drone has an ability that pushes all things around it. This can be used to push the other player to
            higher places.
        </p>
        <p style={{ color: DATA.textColor }}>
            - The drone's harpoon has an eletrical charge. With it the drone can power up generators and control the
            rail switch.
        </p>
        <p style={{ color: DATA.textColor }}>
            - The father's jump can break certain objects if he has enough velocity on impact. Velocity can be aquired
            by falling from high places.
        </p>
        <p style={{ color: DATA.textColor }}>
            - The father's grenade, if it detonates near the drone's harpoon has an area of effect discharge that powers
            up nearby electrical devices.
        </p>
        <p style={{ color: DATA.textColor }}>
            - The vents are blocked by steam pipes and the father needs to switch them in order to help the drone pass
        </p>
        <p style={{ color: DATA.textColor }}>
            - The boss fight can only be won through cooperation. The boss gets staggered after a certain amount of
            hits. Then the players need to do 1 of the 2 combos. They can either use the grenade electrical discharge or
            get the father to a high places from where to fall upon the boss.
        </p>
    </div>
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
            development={TEXT_DATA.development}
            mechanics={TEXT_DATA.mechanics} />
    );
}

export default Techtonic;