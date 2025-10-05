# Blockchain-Enabled-Framework-for-Secure-and-Decentralized-Medical-Data-Sharing

•	Secure and transparent medical data management remains a major challenge in modern healthcare systems. This project implements a Blockchain-Based Medical Data Sharing System leveraging the Ethereum blockchain,      IPFS (InterPlanetary File System), and MetaMask to ensure data privacy, integrity, and patient-centric control.

•	Patients’ medical records are stored on IPFS, with their corresponding hash values registered on the blockchain to guarantee integrity and tamper-resistance. Through this design, patients retain complete            ownership of their records and can grant or revoke access to healthcare professionals via smart contracts.

•	Doctors are able to access records only after receiving explicit permission, thus guaranteeing strict access control and confidentiality of data. 

•	The frontend interface integrates with MetaMask for decentralized transaction signing and authentication, facilitating smooth interaction among patients, doctors, and the blockchain network.

•	By combining blockchain, decentralized storage, and smart contracts, this system provides a trustless environment where patients and doctors can interact securely, eliminating intermediaries and enhancing data      privacy.

# Features

•	Upload and retrieve medical files securely using IPFS, ensuring immutability and decentralized data storage.

•	Patients can grant or revoke access to their records using Ethereum smart contracts, maintaining full ownership and control.

•	Doctors can view records only after explicit permission is provided by the patient, guaranteeing privacy and confidentiality.

•	Seamless authentication and transaction signing via MetaMask, enabling direct interaction with the blockchain.

•	Every action—uploads, access grants, and revocations—is recorded immutably on the blockchain for full transparency.

•	A clean, React.js–based frontend allows patients and doctors to easily upload, share, and access medical data.

# Technologies Used

•	Blockchain: Ethereum

•	Storage: IPFS (Pinata Integration)

•	Wallet: MetaMask

•	Web3 Interaction: Ethers.js

•	Smart Contracts: Solidity

•	Frontend: HTML, CSS, JavaScript

# Installation & Setup

1. Clone the repository:
    ```
    git clone https://github.com/your-username/Blockchain-Medical-Data-Sharing.git
2. Install dependencies for the hardhat:
    ```
   cd Blockchain-Medical-Data-Sharing
   npm install
4. Compile the smart contract for artifacts:
   ```
   npx hardhat compile
   npx hardhat node
5. Deploy the Solidity smart contract to an Ethereum testnet or local development environment.
    ```
    npx hardhat run scripts/deploy.js --network localhost
6. Run the Application
    ```
    npx lite-server
# Configuration

1. Set up environment variables:

   •	Obtain API keys for Pinata to interact with IPFS.

   •	Update the React component (app.js) with your Pinata API keys.

2. Install Metamask:

   •	Ensure Metamask is installed and configured in your browser for Ethereum interactions.

3. Update Contract Address:

   •	After smart contract deployment, make sure to update the contract address in App.js and doctor.js within the React application.

# Usage

Once the setup and configuration are complete, follow these steps to utilize the decentralized Medical Data Sharing system:

1. Connect your MetaMask wallet to the dApp.

2. As a Patient, upload your medical report to IPFS and grant access to a doctor’s address.

3. As a Doctor, connect your wallet and view authorized patient records.

4. All access permissions and transactions are recorded immutably on the blockchain.

# Output
<p align="center">
  <img width="1920" height="1080" alt="Screenshot (22)" src="https://github.com/user-attachments/assets/adf38226-317a-47a0-b73e-7ebdcd9b41d0" />
  <br>
  <em>Fig: Patient User Interface. </em>
</p>

<p align="center">
  <img width="1920" height="1080" alt="Screenshot (23)" src="https://github.com/user-attachments/assets/4fd07412-8510-49be-98dd-3629b08727c9" />
  <br>
  <em>Fig: MetaMask asking for authentication. </em>
</p>

<p align="center">
  <img width="1920" height="1080" alt="Screenshot (25)" src="https://github.com/user-attachments/assets/d3329299-709d-42ee-9429-3767f0667eb4" />
  <br>
  <em>Fig: Doctor User Interface after files fetched . </em>
</p>
