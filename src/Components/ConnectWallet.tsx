import { useState } from 'react';

function shortAddr(addr: string) {
  return addr.slice(0, 6) + '…' + addr.slice(-4);
}

export default function ConnectWallet() {
  const [connected, setConnected] = useState(false);
  const [addr, setAddr] = useState<string | null>(null);

  const toggle = () => {
    if (!connected) {
      const mock = '0xAbC' + Math.random().toString(16).slice(2, 10);
      setAddr(mock);
      setConnected(true);
    } else {
      setConnected(false);
      setAddr(null);
    }
  };

  return (
    <div
      className="card"
      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <div className="small">Wallet</div>
        <div style={{ marginTop: 6 }} className="address">
          {connected && addr ? shortAddr(addr) : 'Not connected'}
        </div>
      </div>
      <div>
        <button className="button" onClick={toggle}>
          {connected ? 'Disconnect' : 'Connect Wallet'}
        </button>
      </div>
    </div>
  );
}
