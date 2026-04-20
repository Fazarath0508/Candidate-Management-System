import React, { useState } from "react";
import Sidebar from "./Components/Sidebar";
import TopNav from "./Components/TopNav";
import Header from "./Components/Header";
import KanbanBoard from "./Components/KanbanBoard";
import RightRail from "./Components/RightRail";
import "./App.css";

function App() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="app-layout">
      <div className="main-area">
        <TopNav />
        <div className="content-row">
          <Sidebar />
          <div className="page-body">
            <Header onOpenCreate={() => setShowCreateModal(true)} />
            <KanbanBoard
              showCreateModal={showCreateModal}
              onCloseCreate={() => setShowCreateModal(false)}
            />
          </div>
          <RightRail />
        </div>
      </div>
    </div>
  );
}

export default App;
