import ConnectWallet from './Components/ConnectWallet';
import PriceChart from './Components/PriceChart';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="title">Mini App</div>
        <div className="small">Demo</div>
      </header>

      <ConnectWallet />
      <PriceChart />

      <footer className="footer">
        <div className="small">Position details</div>
      </footer>
    </div>
  );
}
