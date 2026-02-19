import { Provider } from 'react-redux';
import { store } from './store/store';
import Game from './components/Game';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <h1>Mario Jump Game</h1>
        <Game />
      </div>
    </Provider>
  );
}

export default App;
