// ✅ Doctor.js - Doctor Portal Script

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // replace with deployed address

const contractABI = [
  {
    "inputs":[{"internalType":"address","name":"_patient","type":"address"}],
    "name":"getRecords",
    "outputs":[{"components":[
        {"internalType":"string","name":"ipfsHash","type":"string"},
        {"internalType":"string","name":"fileName","type":"string"},
        {"internalType":"uint256","name":"timestamp","type":"uint256"}],
      "internalType":"struct MedicalDataSharing.Record[]",
      "name":"",
      "type":"tuple[]"}],
    "stateMutability":"view",
    "type":"function"
  },
  {
    "inputs":[{"internalType":"address","name":"","type":"address"},{"internalType":"address","name":"","type":"address"}],
    "name":"access",
    "outputs":[{"internalType":"bool","name":"","type":"bool"}],
    "stateMutability":"view",
    "type":"function"
  },
  {
    "inputs":[{"internalType":"address","name":"_doctor","type":"address"}],
    "name":"grantAccess",
    "outputs":[],
    "stateMutability":"nonpayable",
    "type":"function"
  },
  {
    "inputs":[{"internalType":"address","name":"_doctor","type":"address"}],
    "name":"revokeAccess",
    "outputs":[],
    "stateMutability":"nonpayable",
    "type":"function"
  },
  {
    "inputs":[{"internalType":"string","name":"_ipfsHash","type":"string"},{"internalType":"string","name":"_fileName","type":"string"}],
    "name":"uploadRecord",
    "outputs":[],
    "stateMutability":"nonpayable",
    "type":"function"
  }
];

let contract;
let doctorAddress = "";

// ✅ Connect doctor wallet
async function connectDoctorWallet() {
  if (window.ethereum) {
    try {
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      doctorAddress = accounts[0];
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      contract = new ethers.Contract(contractAddress, contractABI, signer);

      document.getElementById("walletAddress").innerText = `Connected Doctor: ${doctorAddress}`;
      document.getElementById("connectButton").style.display = 'none';
    } catch (err) {
      console.error("Doctor denied wallet connection", err);
    }
  } else {
    alert("Please install MetaMask");
  }
}

// ✅ View patient records
async function viewPatientRecords() {
  const patient = document.getElementById("patientAddress").value.trim();
  const list = document.getElementById("recordList");

  if (!ethers.utils.isAddress(patient)) {
    alert("Please enter a valid patient address");
    return;
  }

  list.innerHTML = "⏳ Loading...";

  try {
    // Check if this doctor has access
    const hasAccess = await contract.access(patient, doctorAddress);

    if (!hasAccess && patient.toLowerCase() !== doctorAddress.toLowerCase()) {
      list.innerHTML = " You do not have access to this patient's records.";
      return;
    }

    const records = await contract.getRecords(patient);

    if (records.length === 0) {
      list.innerText = "No records found for this patient.";
      return;
    }

    list.innerHTML = "";
    records.forEach(record => {
      const div = document.createElement("div");
      const date = new Date(record.timestamp * 1000).toLocaleString();
      div.textContent = `${record.fileName} - ${date}`;

      const link = document.createElement("a");
      link.href = `https://gateway.pinata.cloud/ipfs/${record.ipfsHash}`;
      link.target = "_blank";
      link.textContent = " View File";

      div.appendChild(document.createElement("br"));
      div.appendChild(link);
      div.appendChild(document.createElement("hr"));
      list.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    list.innerText = " Error loading records.";
  }
}

// ✅ Event listeners
document.getElementById("connectButton").addEventListener("click", connectDoctorWallet);
document.getElementById("viewBtn").addEventListener("click", viewPatientRecords);

// ✅ Handle account switch in MetaMask
if (window.ethereum) {
  window.ethereum.on("accountsChanged", async (accounts) => {
    if (accounts.length > 0) {
      await connectDoctorWallet();
    } else {
      doctorAddress = "";
      document.getElementById("walletAddress").innerText = "Disconnected";
      document.getElementById("connectButton").style.display = "block";
    }
  });
}
