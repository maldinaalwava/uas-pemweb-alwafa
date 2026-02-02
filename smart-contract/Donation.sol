// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Donation {
    uint public totalDonation;

    function donate() public payable {
        totalDonation += msg.value;
    }

    function getTotalDonation() public view returns (uint) {
        return totalDonation;
    }
}
