import PlayerCard from './components/PlayerCard/PlayerCard';
import playersData from './data/PlayersData';
import './App.css';

function App() {
  const player = playersData[0];

  return (
    <div className="App">
      <div className= "container">
        <PlayerCard 
        rating = {player.rating}
        position = {player.position}
        name = {player.name}
        playerImage = {player.playerImage}
        countryFlag = {player.countryFlag}
        clubLogo = {player.clubLogo}
        stats={player.stats}
      />
      </div>
     
    </div>
  );
}

export default App;

