import { useEffect, useState } from "react";
import { ethers } from "ethers";
import {
  Wallet,
  Clock,
  AlertCircle,
  Trophy,
  Vote,
  Eye,
  ShieldCheck
} from "lucide-react";
import contractABI from "../services/VotingABI.json";

const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS;
const SEPOLIA_CHAIN_ID = 11155111;
const SEPOLIA_HEX = "0xaa36a7";

export default function UserVoting() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);

  const [electionId, setElectionId] = useState(null);
  const [election, setElection] = useState(null);
  const [status, setStatus] = useState("Loading");

  const [isRegistered, setIsRegistered] = useState(false);
  const [hasCommitted, setHasCommitted] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);

  const [candidates, setCandidates] = useState([]);
  const [countdown, setCountdown] = useState(0);

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [secret, setSecret] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [txHash, setTxHash] = useState(null);

  /* ================= CONNECT WALLET ================= */

  async function connectWallet() {
    if (!window.ethereum) return alert("Install MetaMask");

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    const network = await provider.getNetwork();
    if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_HEX }]
      });
    }

    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    const ctr = new ethers.Contract(
      CONTRACT_ADDRESS,
      contractABI,
      signer
    );

    setAccount(address);
    setContract(ctr);
  }

  /* ================= LOAD STATE ================= */

  async function loadState() {
    if (!contract || !account) return;

    try {
      const counter = Number(await contract.electionCounter());
      if (counter === 0) {
        setStatus("Waiting");
        return;
      }

      setElectionId(counter);

      const e = await contract.elections(counter);
      setElection(e);

      const now = Math.floor(Date.now() / 1000);

      if (!e.started) setStatus("Waiting");
      else if (e.started && !e.ended && now <= Number(e.endTime))
        setStatus("Active");
      else if (e.ended) setStatus("Reveal");
      else setStatus("Ended");

      const registered = await contract.isRegistered(counter, account);
      setIsRegistered(registered);

      const commitHash = await contract.voteCommit(counter, account);
      setHasCommitted(commitHash !== ethers.ZeroHash);

      const revealed = await contract.hasRevealed(counter, account);
      setHasRevealed(revealed);

      const list = await contract.getAllCandidates(counter);
      setCandidates(list);

    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadState();
  }, [contract, account]);

  /* ================= COUNTDOWN ================= */

  useEffect(() => {
    if (!election || status !== "Active") return;

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const diff = Number(election.endTime) - now;
      setCountdown(diff > 0 ? diff : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [election, status]);

  /* ================= COMMIT ================= */

  async function commitVote() {
    if (!selectedCandidate) return;

    const generatedSecret = crypto.randomUUID();
    setSecret(generatedSecret);

    const hash = ethers.keccak256(
      ethers.solidityPacked(
        ["uint256", "string"],
        [selectedCandidate.id, generatedSecret]
      )
    );

    try {
      const tx = await contract.commitVote(electionId, hash);
      const receipt = await tx.wait();
      setTxHash(receipt.hash);
      setShowConfirm(false);
      loadState();
      alert("IMPORTANT: Save this secret for reveal:\n" + generatedSecret);
    } catch (err) {
      alert(err.reason || err.message);
    }
  }

  /* ================= REVEAL ================= */

  async function revealVote() {
    if (!selectedCandidate || !secret) return;

    try {
      const tx = await contract.revealVote(
        electionId,
        selectedCandidate.id,
        secret
      );
      await tx.wait();
      alert("Vote Revealed Successfully");
      loadState();
    } catch (err) {
      alert(err.reason || err.message);
    }
  }

  /* ================= RESULTS ================= */

  function renderResults() {
    let totalVotes = 0;
    candidates.forEach(c => totalVotes += Number(c.voteCount));

    return candidates.map(c => {
      const percent =
        totalVotes === 0
          ? 0
          : (Number(c.voteCount) / totalVotes) * 100;

      return (
        <div key={c.id} className="space-y-4">
          <div className="flex justify-between text-2xl">
            <span>{c.name}</span>
            <span className="font-black">{Number(c.voteCount)} votes</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-6">
            <div
              className="bg-emerald-500 h-6 rounded-full transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      );
    });
  }

  /* ================= UI ================= */

  if (!account)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <button
          onClick={connectWallet}
          className="px-16 py-8 text-4xl font-black rounded-[3rem] bg-emerald-500 hover:bg-emerald-400 transition"
        >
          CONNECT WALLET
        </button>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(30,64,175,0.2),transparent_50%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.1),transparent_50%)]" />

      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/50 border-b border-white/10 px-12 py-6 flex justify-between items-center">
        <h1 className="text-5xl font-black flex items-center gap-4">
          <ShieldCheck size={32} />
          Secure Voting
        </h1>
        <div className="font-mono text-xl text-slate-300 truncate max-w-xs">
          {account}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-16 space-y-16 relative z-10">

        {/* Status Section */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-6">
          <h2 className="text-6xl font-black flex items-center gap-4">
            <Clock size={32} />
            1. Election Status
          </h2>

          <div className="text-3xl">
            Status:{" "}
            <span
              className={`px-6 py-3 rounded-full text-2xl font-black ${
                status === "Active"
                  ? "bg-emerald-500 animate-pulse"
                  : status === "Reveal"
                  ? "bg-blue-500"
                  : status === "Ended"
                  ? "bg-red-500"
                  : "bg-slate-600"
              }`}
            >
              {status}
            </span>
          </div>

          {status === "Active" && (
            <div className="flex items-center gap-4 text-3xl text-emerald-400">
              <Clock size={28} />
              {countdown}s Remaining
            </div>
          )}
        </div>

        {/* Voting Section */}
        {status === "Active" && (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-10">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <Vote size={32} />
              2. Cast Your Vote
            </h2>

            <div className="grid md:grid-cols-2 gap-10">
              {candidates.map(c => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCandidate(c);
                    setShowConfirm(true);
                  }}
                  disabled={hasCommitted}
                  className="py-8 text-3xl font-black rounded-[2rem] bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-500 transition"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Reveal Section */}
        {status === "Reveal" && hasCommitted && !hasRevealed && (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-8">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <Eye size={32} />
              3. Reveal Your Vote
            </h2>

            <input
              placeholder="Enter Your Secret Code"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="w-full py-6 px-8 text-2xl bg-slate-800 rounded-2xl"
            />

            <button
              onClick={revealVote}
              className="w-full py-8 text-3xl font-black rounded-[2rem] bg-blue-600 hover:bg-blue-500 transition"
            >
              REVEAL VOTE
            </button>
          </div>
        )}

        {/* Results */}
        {status === "Ended" && (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-8">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <Trophy size={32} />
              Final Results
            </h2>
            {renderResults()}
          </div>
        )}

        {/* Etherscan Link */}
        {txHash && (
          <div className="text-center text-2xl">
            <a
              href={`https://sepolia.etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 underline"
            >
              View Transaction on Etherscan
            </a>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-slate-900 p-12 rounded-[3rem] space-y-8 border border-white/10 backdrop-blur-xl">
            <h3 className="text-5xl font-black">Confirm Your Vote</h3>
            <div className="flex gap-6">
              <button
                onClick={commitVote}
                className="flex-1 py-8 text-3xl font-black rounded-[2rem] bg-emerald-500 hover:bg-emerald-400"
              >
                CONFIRM
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-8 text-3xl font-black rounded-[2rem] bg-slate-700"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
