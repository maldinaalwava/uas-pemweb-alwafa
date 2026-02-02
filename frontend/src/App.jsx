import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { contractABI } from "./abi";

const contractAddress = "0xA1b2C3D4e5F678901234567890aBCdEf12345678";


function App() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");
  const [transactions, setTransactions] = useState("");
  const [totalDonation, setTotalDonation] = useState("");

  // ambil data backend
  useEffect(() => {
    fetch("http://localhost:5000/api/transactions")
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(() => setTransactions([]));
  }, []);

  // connect MetaMask
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask tidak terdeteksi");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();
      const bal = await provider.getBalance(addr);

      setAddress(addr);
      setBalance(ethers.formatEther(bal));
    } catch (error) {
      alert("Gagal connect MetaMask");
    }
  };

  // baca smart contract
  const readContract = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        provider
      );

      const total = await contract.getTotalDonation();
      setTotalDonation(ethers.formatEther(total));
    } catch (error) {
      alert("Gagal membaca smart contract");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>UAS Pemrograman Web</h1>

      <button onClick={connectWallet}>Connect MetaMask</button>
      <p><b>Wallet:</b> {address}</p>
      <p><b>Saldo:</b> {balance} ETH</p>

      <hr />

      <button onClick={readContract}>Baca Total Donasi</button>
      <p><b>Total Donasi:</b> {totalDonation} ETH</p>

      <hr />

      <h3>Data Transaksi (Backend)</h3>
      <ul>
        {Array.isArray(transactions) &&
          transactions.map(tx => (
            <li key={tx.id}>
              {tx.from} - {tx.amount}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;
