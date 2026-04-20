import React from 'react';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Canvas from './components/Canvas';
import ConfigPanel from './components/ConfigPanel';
import SimulationOverlay from './components/SimulationOverlay';

function App() {
  return (
    <Layout>
      <Topbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 relative">
          <Canvas />
          <ConfigPanel />
        </main>
      </div>
      <SimulationOverlay />
    </Layout>
  );
}

export default App;
