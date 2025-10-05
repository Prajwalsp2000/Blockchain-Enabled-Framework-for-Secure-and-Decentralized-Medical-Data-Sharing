// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MedicalDataSharing {
    struct Record {
        string ipfsHash;
        string fileName;
        uint256 timestamp;
    }

    mapping(address => Record[]) private records;               // patient => records
    mapping(address => mapping(address => bool)) public access; // patient => doctor => allowed

    event RecordUploaded(address indexed patient, string ipfsHash, string fileName);
    event AccessGranted(address indexed patient, address indexed doctor);
    event AccessRevoked(address indexed patient, address indexed doctor);

    // upload medical record
    function uploadRecord(string memory _ipfsHash, string memory _fileName) public {
        records[msg.sender].push(Record(_ipfsHash, _fileName, block.timestamp));
        emit RecordUploaded(msg.sender, _ipfsHash, _fileName);
    }

    // grant permission to doctor
    function grantAccess(address _doctor) public {
        access[msg.sender][_doctor] = true;
        emit AccessGranted(msg.sender, _doctor);
    }

    // revoke permission
    function revokeAccess(address _doctor) public {
        access[msg.sender][_doctor] = false;
        emit AccessRevoked(msg.sender, _doctor);
    }

    // view patient records (only if doctor has access OR patient himself)
    function getRecords(address _patient) public view returns (Record[] memory) {
        require(msg.sender == _patient || access[_patient][msg.sender], "No permission");
        return records[_patient];
    }

    // NEW: check if a doctor has access to a patient's records
    function hasAccess(address _patient, address _doctor) public view returns (bool) {
        return access[_patient][_doctor];
    }
}
