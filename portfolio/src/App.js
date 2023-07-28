import { Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import TheHandbook from './pages/professional/TheHandbook';
import TheSipOfLife from './pages/released/TheSipOfLife';
import RootRot from './pages/projects/gamejams/RootRot';
import SnailsInPeril from './pages/projects/gamejams/SnailsInPeril';
import Privacy from './pages/projects/gamejams/Privacy';
import ModuleWreck from './pages/projects/gamejams/ModuleWreck';
import JoculCuUrsi from './pages/projects/gamejams/JoculCuUrsi';
import NeetRush from './pages/projects/gamejams/NeetRush';
import Techtonic from './pages/projects/team/Techtonic';
import AttackOnBastille from './pages/projects/team/AttackOnBastille';
import ChessPP from './pages/projects/prototypes/ChessPP';
import CueClash from './pages/projects/team/CueClash';
import Only2Percent from './pages/projects/gamejams/Only2Percent';

import "./components/Animation.css"

function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/thehandbook" element={<TheHandbook />} />
			<Route path="/thesipoflife" element={<TheSipOfLife />} />
			{ /* game jams */ }
			<Route path="/only2percent" element={<Only2Percent />} />
			<Route path="/rootrot" element={<RootRot />} />
			<Route path="/snailsinperil" element={<SnailsInPeril />} />
			<Route path="/privacy" element={<Privacy />} />
			<Route path="/modulewreck" element={<ModuleWreck />} />
			<Route path="/joculcuursi" element={<JoculCuUrsi />} />
			<Route path="/neetrush" element={<NeetRush />} />
			{ /* team */ }
			<Route path="/cueclash" element={<CueClash />} />
			<Route path="/techtonic" element={<Techtonic />} />
			<Route path="/attackonbastille" element={<AttackOnBastille />} />
			{ /* prototypes */ }
			<Route path="/chesspp" element={<ChessPP />} />
		</Routes>
	);
}

export default App;
