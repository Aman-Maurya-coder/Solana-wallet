import React from 'react';
import {Routes, Route} from 'react-router-dom';
import {Home} from '../pages/Home.jsx';
import Transfer from '../pages/Transfer.jsx';
import Swap from '../pages/Swap.jsx';

function App() {
    return ( 
	<Routes>
		<Route path='/' element={<Home />} />
		<Route path='/transfer' element={<Transfer />}></Route>
		<Route path='/swap' element={<Swap />}></Route>
	</Routes>
	
	);
}


export default App;
