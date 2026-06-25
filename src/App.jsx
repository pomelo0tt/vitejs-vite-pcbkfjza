import React, { useState } from 'react';

const INITIAL_TEAMS = [
  { name: "Lucario Legends", players: ["Player1", "Player2", "Player3", "Player4", "Player5"] },
  { name: "Cinderace Squad", players: ["Ace1", "Ace2", "Ace3", "Ace4", "Ace5"] },
  { name: "Gengar Gang", players: ["Spook1", "Spook2", "Spook3", "Spook4", "Spook5"] },
  { name: "Pikachu Pals", players: ["Volt1", "Volt2", "Volt3", "Volt4", "Volt5"] }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('bracket'); 
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [newTeamName, setNewTeamName] = useState('');
  const [playerInputs, setPlayerInputs] = useState(['', '', '', '', '']);
  const [chatInput, setChatInput] = useState('');
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [uploadedFileName, setUploadedFileName] = useState(null);

  const [messages, setMessages] = useState([
    { sender: "System", text: "Match started. Format: Best of 3 (Swiss Phase 1). Match ID: #1049", time: "12:00 PM" },
    { sender: "Lucario Legends", text: "Lobby created. Name: UNITE-4829, Pass: 123. Top path preference.", time: "12:01 PM" }
  ]);

  const handleRegisterTeam = (e) => {
    e.preventDefault();
    if (!newTeamName.trim() || playerInputs.some(p => !p.trim())) {
      alert("Please fill in the Team Name and all 5 player slots!");
      return;
    }
    setTeams([...teams, { name: newTeamName, players: [...playerInputs] }]);
    setNewTeamName('');
    setPlayerInputs(['', '', '', '', '']);
    alert("Team successfully registered!");
  };

  const handlePlayerInputChange = (index, value) => {
    const updated = [...playerInputs];
    updated[index] = value;
    setPlayerInputs(updated);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages([...messages, { sender: "Cinderace Squad (You)", text: chatInput, time: "12:04 PM" }]);
    setChatInput('');
  };

  return (
    <div className="min-h-screen bg-[#0c0f12] text-[#f3f4f6] font-sans antialiased">
      <header className="border-b border-[#202631] bg-[#13171e] px-6 py-3 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-widest font-black bg-[#0072ef] text-white px-2 py-1 rounded-sm">AEOS</span>
          <div>
            <h1 className="text-md font-bold tracking-tight text-white">Aeos Championship Series 2026</h1>
            <p className="text-[11px] text-[#9ca3af] font-mono">Unite 5v5 Premier • Bracket Stage</p>
          </div>
        </div>
        
        <div className="flex border border-[#202631] bg-[#0c0f12] p-0.5 rounded">
          {['signup', 'bracket', 'matchroom'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === tab 
                  ? 'bg-[#202631] text-white border border-[#3b4556]' 
                  : 'text-[#9ca3af] hover:text-white hover:bg-[#13171e]'
              }`}
            >
              {tab === 'signup' ? 'Registration' : tab === 'bracket' ? 'Brackets' : 'Match Room'}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === 'signup' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="bg-[#13171e] border border-[#202631] p-5 rounded">
              <div className="border-b border-[#202631] pb-3 mb-4">
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#0072ef]">New Team Registration</h2>
                <p className="text-[11px] text-[#9ca3af]">Ensure rosters match player handles exactly.</p>
              </div>
              
              <form onSubmit={handleRegisterTeam} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#9ca3af] uppercase tracking-wider mb-1">Team Name</label>
                  <input 
                    type="text" required placeholder="Enter team name..."
                    value={newTeamName} onChange={(e) => setNewTeamName(e.target.value)}
                    className="w-full bg-[#0c0f12] border border-[#202631] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#0072ef]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#9ca3af] uppercase tracking-wider">Roster (5 Players)</label>
                  {playerInputs.map((player, idx) => (
                    <input 
                      key={idx} type="text" required placeholder={idx === 0 ? "Captain Name" : `Player ${idx + 1}`}
                      value={player} onChange={(e) => handlePlayerInputChange(idx, e.target.value)}
                      className="w-full bg-[#0c0f12] border border-[#202631] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#0072ef]"
                    />
                  ))}
                </div>
                <button type="submit" className="w-full bg-[#0072ef] hover:bg-[#0061cb] text-white font-bold py-2 px-4 rounded text-xs uppercase tracking-wider transition">
                  Register Squad
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-[#13171e] border border-[#202631] rounded overflow-hidden">
              <div className="p-4 bg-[#191f29] border-b border-[#202631] flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Registered Teams Ledger</span>
                <span className="bg-[#0c0f12] border border-[#202631] text-[10px] font-mono text-[#9ca3af] px-2 py-0.5 rounded">{teams.length} Teams Enlisted</span>
              </div>
              
              <div className="divide-y divide-[#202631]">
                {teams.map((team, idx) => (
                  <div key={idx} className="p-4 grid grid-cols-1 md:grid-cols-3 items-center gap-2 hover:bg-[#171c25] transition">
                    <div className="text-sm font-bold text-white truncate">{team.name}</div>
                    <div className="md:col-span-2 flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] bg-[#0072ef]/10 text-[#0072ef] border border-[#0072ef]/20 px-1.5 py-0.5 rounded font-mono">👑 {team.players[0]}</span>
                      {team.players.slice(1).map((p, i) => (
                        <span key={i} className="text-[10px] bg-[#0c0f12] border border-[#202631] text-[#9ca3af] px-1.5 py-0.5 rounded font-mono">⚔️ {p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bracket' && (
          <div className="space-y-10">
            <div>
              <div className="flex justify-between items-center bg-[#13171e] border border-[#202631] p-3 rounded mb-4">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-white">Phase 1: Swiss Qualifiers</h2>
                  <p className="text-[11px] text-[#9ca3af]">Round 1 of 3 • Best of 3</p>
                </div>
                <div className="text-[10px] font-mono bg-[#e28743]/10 text-[#e28743] border border-[#e28743]/20 px-2 py-1 rounded">Swiss Engine Active</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-[#13171e] border border-[#202631] rounded hover:border-[#3b4556] transition flex flex-col justify-between">
                  <div className="divide-y divide-[#202631]">
                    <div className="flex justify-between items-center p-2.5 text-xs">
                      <span className="font-medium text-white">Lucario Legends</span>
                      <span className="font-mono bg-[#0c0f12] border border-[#202631] px-2 py-0.5 rounded text-[#0072ef] font-bold">--</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 text-xs">
                      <span className="font-medium text-white">Cinderace Squad</span>
                      <span className="font-mono bg-[#0c0f12] border border-[#202631] px-2 py-0.5 rounded text-[#0072ef] font-bold">--</span>
                    </div>
                  </div>
                  <div className="bg-[#0c0f12] px-2.5 py-1.5 border-t border-[#202631] flex justify-between items-center text-[10px]">
                    <span className="text-[#9ca3af] font-mono">Match #01</span>
                    <button onClick={() => setActiveTab('matchroom')} className="text-[#0072ef] font-bold hover:underline">Open Matchroom →</button>
                  </div>
                </div>

                <div className="bg-[#13171e] border border-[#202631] rounded opacity-60 flex flex-col justify-between">
                  <div className="divide-y divide-[#202631]">
                    <div className="flex justify-between items-center p-2.5 text-xs">
                      <span className="font-medium text-[#9ca3af]">Gengar Gang</span>
                      <span className="font-mono bg-[#0c0f12] border border-[#202631] px-2 py-0.5 rounded text-gray-600">0</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 text-xs">
                      <span className="font-medium text-[#9ca3af]">Pikachu Pals</span>
                      <span className="font-mono bg-[#0c0f12] border border-[#202631] px-2 py-0.5 rounded text-gray-600">0</span>
                    </div>
                  </div>
                  <div className="bg-[#0c0f12] px-2.5 py-1.5 border-t border-[#202631] flex justify-between items-center text-[10px]">
                    <span className="text-gray-500 font-mono">Match #02</span>
                    <span className="text-gray-500 font-medium">Awaiting Setup</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center bg-[#13171e] border border-[#202631] p-3 rounded mb-4">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-white">Phase 2: Championship Bracket</h2>
                  <p className="text-[11px] text-[#9ca3af]">Top 4 Cut • Single Elimination • Best of 5</p>
                </div>
                <div className="text-[10px] font-mono bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/20 px-2 py-1 rounded">Locked Phase</div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-start gap-6 p-6 bg-[#13171e] border border-[#202631] rounded">
                <div className="space-y-4 w-full max-w-xs">
                  <div className="text-[9px] font-bold uppercase text-[#9ca3af] tracking-widest pl-1">Semifinals</div>
                  <div className="bg-[#0c0f12] border border-[#202631] rounded divide-y divide-[#202631]">
                    <div className="p-2 text-xs text-gray-500 flex justify-between">
                      <span>#1 Seed (TBD)</span>
                      <span className="font-mono">0</span>
                    </div>
                    <div className="p-2 text-xs text-gray-500 flex justify-between">
                      <span>#4 Seed (TBD)</span>
                      <span className="font-mono">0</span>
                    </div>
                  </div>
                </div>
                <div className="text-[#202631] font-mono text-xl hidden md:block">─►</div>
                <div className="space-y-4 w-full max-w-xs">
                  <div className="text-[9px] font-bold uppercase text-[#a855f7] tracking-widest pl-1">Grand Finals</div>
                  <div className="bg-[#0c0f12] border border-[#a855f7]/30 rounded p-3 text-xs text-gray-500 italic">
                    Awaiting bracket advancement parameters...
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'matchroom' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 bg-[#13171e] border border-[#202631] rounded flex flex-col h-[520px]">
              <div className="bg-[#191f29] p-3 border-b border-[#202631] flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-white">Match Room #01 • Lobby Dispatch</div>
                  <div className="text-[10px] text-[#9ca3af] font-mono">Lucario Legends vs Cinderace Squad</div>
                </div>
                <span className="text-[9px] font-bold bg-[#0c0f12] border border-[#202631] text-[#9ca3af] px-2 py-1 rounded font-mono">BO3</span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0c0f12]/50 font-mono text-xs">
                {messages.map((msg, idx) => (
                  <div key={idx} className="border-l-2 border-[#202631] pl-3 py-0.5">
                    <div className="flex items-baseline gap-2 mb-0.5">
                      <span className={`font-bold text-[11px] ${msg.sender === "System" ? 'text-[#e28743]' : 'text-white'}`}>{msg.sender}</span>
                      <span className="text-[9px] text-gray-600">{msg.time}</span>
                    </div>
                    <p className="text-[#d1d5db]">{msg.text}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-[#191f29] border-t border-[#202631] flex gap-2">
                <input 
                  type="text" placeholder="Type lobby parameters or message opponent..."
                  value={chatInput} onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 bg-[#0c0f12] border border-[#202631] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#0072ef]"
                />
                <button onClick={handleSendMessage} className="bg-[#0072ef] hover:bg-[#0061cb] text-white text-xs font-bold px-4 rounded transition uppercase tracking-wider">
                  Send
                </button>
              </div>
            </div>

            <div className="bg-[#13171e] border border-[#202631] p-5 rounded space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">Report Match Scores</h3>
                <p className="text-[11px] text-[#9ca3af]">Enter match counts and upload a verification screenshot.</p>
              </div>

              <div className="space-y-3 font-mono">
                <div className="flex items-center justify-between bg-[#0c0f12] border border-[#202631] p-2.5 rounded">
                  <span className="text-xs text-white font-sans truncate">Lucario Legends</span>
                  <input 
                    type="number" min="0" max="3" value={score1} onChange={(e) => setScore1(parseInt(e.target.value) || 0)}
                    className="w-12 bg-[#13171e] border border-[#202631] text-center rounded py-1 text-sm font-bold text-white focus:outline-none focus:border-[#0072ef]"
                  />
                </div>
                <div className="flex items-center justify-between bg-[#0c0f12] border border-[#202631] p-2.5 rounded">
                  <span className="text-xs text-white font-sans truncate">Cinderace Squad</span>
                  <input 
                    type="number" min="0" max="3" value={score2} onChange={(e) => setScore2(parseInt(e.target.value) || 0)}
                    className="w-12 bg-[#13171e] border border-[#202631] text-center rounded py-1 text-sm font-bold text-white focus:outline-none focus:border-[#0072ef]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#9ca3af] uppercase tracking-wider mb-2">Screenshot Evidence</label>
                <div className="border border-dashed border-[#202631] rounded bg-[#0c0f12] p-4 text-center hover:border-[#3b4556] transition cursor-pointer relative">
                  <input 
                    type="file" accept="image/*" 
                    onChange={(e) => setUploadedFileName(e.target.files?.[0]?.name || null)}
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                  <span className="text-[11px] text-[#9ca3af] font-mono block truncate px-2">
                    {uploadedFileName ? `📄 ${uploadedFileName}` : "📁 Click to upload match capture"}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => alert(`Score reported: ${score1} - ${score2}. Awaiting verification.`)}
                className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold py-2.5 rounded text-xs uppercase tracking-wider transition"
              >
                Submit Scores
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}