// ✅ Final working app.js with full ABI + doctor dropdown + clean view rendering

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Your deployed address

const contractABI = [
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"patient","type":"address"},{"indexed":true,"internalType":"address","name":"doctor","type":"address"}],"name":"AccessGranted","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"patient","type":"address"},{"indexed":true,"internalType":"address","name":"doctor","type":"address"}],"name":"AccessRevoked","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"patient","type":"address"},{"indexed":false,"internalType":"string","name":"ipfsHash","type":"string"},{"indexed":false,"internalType":"string","name":"fileName","type":"string"}],"name":"RecordUploaded","type":"event"},
  {"inputs":[{"internalType":"address","name":"","type":"address"},{"internalType":"address","name":"","type":"address"}],"name":"access","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"_patient","type":"address"}],"name":"getRecords","outputs":[{"components":[{"internalType":"string","name":"ipfsHash","type":"string"},{"internalType":"string","name":"fileName","type":"string"},{"internalType":"uint256","name":"timestamp","type":"uint256"}],"internalType":"struct MedicalDataSharing.Record[]","name":"","type":"tuple[]"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"_doctor","type":"address"}],"name":"grantAccess","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"_doctor","type":"address"}],"name":"revokeAccess","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"string","name":"_ipfsHash","type":"string"},{"internalType":"string","name":"_fileName","type":"string"}],"name":"uploadRecord","outputs":[],"stateMutability":"nonpayable","type":"function"}
];

let contract;
let userAddress = "";

async function connectWallet() {
  if (window.ethereum) {
    try {
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      userAddress = accounts[0];
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      contract = new ethers.Contract(contractAddress, contractABI, signer);
      document.getElementById("walletAddress").innerText = `Connected: ${userAddress}`;
      document.getElementById("connectButton").style.display = 'none';

      populateDoctorDropdown();
    } catch (err) {
      console.error("User denied wallet connection", err);
    }
  } else {
    alert("Please install MetaMask");
  }
}

// 🔽 Fill dropdown with other addresses
async function populateDoctorDropdown() {
  const dropdown = document.getElementById("doctorDropdown");
  dropdown.innerHTML = '<option value="">-- Select a doctor address --</option>';

  const allAccounts = await ethereum.request({ method: 'eth_accounts' });
  allAccounts.forEach(addr => {
    if (addr.toLowerCase() !== userAddress.toLowerCase()) {
      const option = document.createElement("option");
      option.value = addr;
      option.textContent = addr;
      dropdown.appendChild(option);
    }
  });
}

window.addEventListener('load', async () => {
  if (window.ethereum && window.ethereum.selectedAddress) {
    await connectWallet();
  }
});

if (window.ethereum) {
  window.ethereum.on('accountsChanged', async (accounts) => {
    if (accounts.length > 0) {
      await connectWallet();
    } else {
      document.getElementById("walletAddress").innerText = "Disconnected";
      document.getElementById("connectButton").style.display = 'block';
    }
  });
}

document.getElementById("connectButton").addEventListener("click", connectWallet);

document.getElementById("fileInput").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    document.getElementById("fileName").value = file.name;
  }
});

async function uploadFileToIPFS(file) {
  const formData = new FormData();
  formData.append("file", file);

  const metadata = JSON.stringify({ name: file.name });
  formData.append("pinataMetadata", metadata);

  const options = JSON.stringify({ cidVersion: 0 });
  formData.append("pinataOptions", options);

  const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
    method: "POST",
    headers: {
      pinata_api_key: "7f1613ec37ae30200542",
      pinata_secret_api_key: "61e7f265b6857b0096722bf05f6d81798ce361ad6b15576329d204fa9100652b"
    },
    body: formData
  });

  const data = await res.json();
  return data.IpfsHash;
}

async function uploadReport() {
  const file = document.getElementById("fileInput").files[0];
  const fileName = document.getElementById("fileName").value;
  const status = document.getElementById("uploadStatus");

  if (!file || !fileName) {
    alert("Please select a file and enter a name");
    return;
  }

  try {
    status.innerText = "Uploading to IPFS...";
    const ipfsHash = await uploadFileToIPFS(file);
    status.innerText = "Saving to Blockchain...";
    await contract.uploadRecord(ipfsHash, fileName);
    status.innerHTML = `Uploaded: <a href='https://gateway.pinata.cloud/ipfs/${ipfsHash}' target='_blank'>View File</a>`;
  } catch (error) {
    console.error(error);
    status.innerText = " Upload failed.";
  }
}

async function grantAccess() {
  const doctor = document.getElementById("doctorDropdown").value;
  if (!ethers.utils.isAddress(doctor)) {
    alert("Please select a valid doctor address");
    return;
  }
  await contract.grantAccess(doctor);
  alert("Access granted to doctor");
}

async function viewRecords() {
  const patient = document.getElementById("patientAddress").value;
  const list = document.getElementById("recordList");
  list.innerHTML = "Loading...";
  try {
    const records = await contract.getRecords(patient);
    if (records.length === 0) {
      list.innerText = "No records found.";
      return;
    }
    list.innerHTML = "";
    records.forEach((record, i) => {
      const div = document.createElement("div");
      const date = new Date(record.timestamp * 1000).toLocaleString();

      div.textContent = `${record.fileName} - ${date}`;

      const link = document.createElement('a');
      link.href = `https://gateway.pinata.cloud/ipfs/${record.ipfsHash}`;
      link.textContent = "View File";
      link.target = "_blank";

      div.appendChild(document.createElement('br'));
      div.appendChild(link);
      div.appendChild(document.createElement('hr'));

      list.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    list.innerText = "Access denied or error occurred.";
  }
}

document.getElementById("uploadBtn").addEventListener("click", uploadReport);
document.getElementById("grantBtn").addEventListener("click", grantAccess);
document.getElementById("viewBtn").addEventListener("click", viewRecords);
