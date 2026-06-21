import { useState } from 'react';

const SimpleCard = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', margin: '20px 0' }}>
      <h2>Counter Card</h2>
      <p>Tombol telah diklik: <strong>{count}</strong> kali</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '8px 16px', cursor: 'pointer', marginTop: '10px' }}
      >
        Klik!
      </button>
    </div>
  );
};

export default SimpleCard;