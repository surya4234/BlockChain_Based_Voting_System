import { useEffect, useState } from "react";
import { ethers } from "ethers";
import toast, { Toaster } from "react-hot-toast";
import {
  ShieldCheck,
  PlusCircle,
  PlayCircle,
  StopCircle,
  Users,
  Trophy,
  Activity
} from "lucide-react";
import contractABI from "../services/VotingABI.json";

const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS;
const SEPOLIA_CHAIN_ID = 11155111;

export default function AdminDashboard() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [electionId, setElectionId] = useState(0);
  const [election, setElection] = useState(null);
  const [status, setStatus] = useState("No Election");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [candidateName, setCandidateName] = useState("");

  const [candidates, setCandidates] = useState([]);
  const [winner, setWinner] = useState(null);
  const [totalVotes, setTotalVotes] = useState(0);

  const [loading, setLoading] = useState(false);

  /* ---------------- CONNECT WALLET ---------------- */

  async function connectWallet() {
    try {
      if (!window.ethereum) throw new Error("Install MetaMask");

      const provider = new ethers.BrowserProvider(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });

      const network = await provider.getNetwork();
      if (Number(network.chainId) !== SEPOLIA_CHAIN_ID)
        throw new Error("Switch to Sepolia");

      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      const ctr = new ethers.Contract(
        CONTRACT_ADDRESS,
        contractABI,
        signer
      );

      const adminAddr = await ctr.admin();

      setAccount(address);
      setContract(ctr);
      setIsAdmin(address.toLowerCase() === adminAddr.toLowerCase());

      toast.success("Wallet Connected");
    } catch (err) {
      toast.error(err.message);
    }
  }

  /* ---------------- LOAD STATE ---------------- */

  async function loadState() {
    if (!contract) return;

    const counter = Number(await contract.electionCounter());

    if (counter === 0) {
      setStatus("No Election");
      return;
    }

    setElectionId(counter);

    const e = await contract.elections(counter);
    setElection(e);

    if (!e.started) setStatus("Not Started");
    else if (e.started && !e.ended) setStatus("Live");
    else setStatus("Ended");

    const list = await contract.getAllCandidates(counter);
    setCandidates(list);

    let votes = 0;
    list.forEach(c => votes += Number(c.voteCount));
    setTotalVotes(votes);

    if (e.ended) {
      const result = await contract.getWinner(counter);
      setWinner(result[0]);
    }
  }

  useEffect(() => {
    loadState();
  }, [contract]);

  /* ---------------- SAFE TX ---------------- */

  async function safeTx(txFunc) {
    try {
      setLoading(true);
      const tx = await txFunc();
      toast.loading("Transaction Pending...", { id: "tx" });

      const receipt = await tx.wait();

      toast.success(
        <a
          href={`https://sepolia.etherscan.io/tx/${receipt.hash}`}
          target="_blank"
          rel="noreferrer"
        >
          View on Etherscan
        </a>,
        { id: "tx" }
      );

      loadState();
    } catch (err) {
      toast.error(err.reason || err.message, { id: "tx" });
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- ACTIONS ---------------- */

  const createElection = () => {
    if (!title || !description) {
      toast.error("Title & Description required");
      return;
    }
    safeTx(() => contract.createElection(title, description));
    setTitle("");
    setDescription("");
  };

  const startElection = () => {
    const now = Math.floor(Date.now() / 1000);
    const end = now + 3600;
    safeTx(() =>
      contract.startElection(electionId, now, end)
    );
  };

  const endElection = () =>
    safeTx(() =>
      contract.endElection(electionId)
    );

  const addCandidate = () => {
    if (!candidateName.trim()) {
      toast.error("Candidate name required");
      return;
    }
    safeTx(() =>
      contract.addCandidate(electionId, candidateName)
    );
    setCandidateName("");
  };

  /* ---------------- UI ---------------- */

  if (!account)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <Toaster />
        <button
          onClick={connectWallet}
          className="px-16 py-8 text-3xl font-black rounded-[3rem] bg-emerald-500 hover:bg-emerald-400 transition"
        >
          CONNECT WALLET
        </button>
      </div>
    );

  if (!isAdmin)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-red-400 text-4xl font-black">
        <Toaster />
        ACCESS DENIED – ADMIN ONLY
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(30,64,175,0.2),transparent_50%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.1),transparent_50%)]" />

      <Toaster />

      {/* Top Bar */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/50 border-b border-white/10 px-12 py-6 flex justify-between items-center">
        <h1 className="text-4xl font-black flex items-center gap-4">
          <ShieldCheck size={32} />
          Elder Blockchain Voting
        </h1>
        <div className="text-xl font-mono text-slate-300 truncate max-w-xs">
          {account}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 p-16 relative z-10">

        {/* ---------------- MANAGEMENT ACTIONS ---------------- */}
        <div className="space-y-12">

          {/* Create Election */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-8">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <PlusCircle size={32} />
              1. Create Election
            </h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Election Title"
              className="w-full py-5 px-8 text-2xl bg-slate-800 rounded-2xl"
            />

            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Election Description"
              className="w-full py-5 px-8 text-2xl bg-slate-800 rounded-2xl"
            />

            <button
              onClick={createElection}
              disabled={loading}
              className="w-full py-8 text-3xl font-black rounded-[2rem] bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-500 transition"
            >
              CREATE ELECTION
            </button>
          </div>

          {/* Add Candidate */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-8">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <Users size={32} />
              2. Add Candidate
            </h2>

            <input
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              placeholder="Candidate Name"
              className="w-full py-5 px-8 text-2xl bg-slate-800 rounded-2xl"
            />

            <button
              onClick={addCandidate}
              disabled={loading || status !== "Not Started"}
              className="w-full py-8 text-3xl font-black rounded-[2rem] bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-500 transition"
            >
              ADD CANDIDATE
            </button>
          </div>

          {/* Start / End */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-6">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <PlayCircle size={32} />
              3. Control Election
            </h2>

            <div className="flex gap-6">
              <button
                onClick={startElection}
                disabled={loading || electionId === 0}
                className="flex-1 py-8 text-3xl font-black rounded-[2rem] bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500"
              >
                START
              </button>

              <button
                onClick={endElection}
                disabled={loading || electionId === 0}
                className="flex-1 py-8 text-3xl font-black rounded-[2rem] bg-red-600 disabled:bg-slate-700 disabled:text-slate-500"
              >
                END
              </button>
            </div>
          </div>

        </div>

        {/* ---------------- LIVE MONITORING ---------------- */}
        <div className="space-y-12">

          {/* Status Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-6">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <Activity size={32} />
              Live Status
            </h2>

            <div className="text-3xl">
              Election ID: <span className="font-black">{electionId}</span>
            </div>

            <div className="text-3xl">
              Status:{" "}
              <span
                className={`px-6 py-3 rounded-full text-2xl font-black ${
                  status === "Live"
                    ? "bg-emerald-500 animate-pulse"
                    : status === "Ended"
                    ? "bg-red-500"
                    : "bg-slate-600"
                }`}
              >
                {status}
              </span>
            </div>

            {status === "Ended" && (
              <>
                <div className="text-3xl">Total Votes: {totalVotes}</div>
                <div className="text-3xl font-black text-emerald-400">
                  Winner: {winner}
                </div>
              </>
            )}
          </div>

          {/* Candidates */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 space-y-6">
            <h2 className="text-6xl font-black flex items-center gap-4">
              <Trophy size={32} />
              Candidates
            </h2>

            {candidates.length === 0 ? (
              <p className="text-2xl text-slate-400">
                No candidates added yet.
              </p>
            ) : (
              candidates.map((c) => (
                <div
                  key={c.id}
                  className="flex justify-between text-2xl border-b border-white/10 py-4"
                >
                  <span>{c.name}</span>
                  <span className="font-black">
                    {Number(c.voteCount)} votes
                  </span>
                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
