let web3;
let contract;

const contractAddress = "0xfc91BdC4B9068E2A88578E62d714078bcBAAE68E";

const abi = [
  {
    inputs: [],
    name: 'documentHash',
    outputs: [ [Object] ],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [],
    name: 'getDocument',
    outputs: [ [Object] ],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [ [Object] ],
    name: 'storeDocument',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function'
  }
];


window.onload = async () => {

 if(window.ethereum){
   web3 = new Web3(window.ethereum);
   await window.ethereum.enable();
 }

 contract = new web3.eth.Contract(abi, contractAddress);

};