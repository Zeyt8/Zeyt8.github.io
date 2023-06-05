import { Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import TheHandbook from './pages/TheHandbook';
import TheSipOfLife from './pages/TheSipOfLife';

function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/thehandbook" element={<TheHandbook />} />
			<Route path="/thesipoflife" element={<TheSipOfLife />} />
		</Routes>
	);
}

export default App;
