// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
contract DocumentStorage {
    string[] public documents;
    function storeDocument(string memory _doc) public {
        documents.push(_doc);
    }
    function getDocument(uint index) public view returns (string memory) {
        return documents[index];
    }
    function getCount() public view returns (uint) {
        return documents.length;
    }
}