import React from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { NavLink } from "react-router-dom";
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from '@solana/web3.js';


function Transfer() {
    const { connection } = useConnection();
    const { publicKey, sendTransaction } = useWallet();
    const handleTransfer = async (e) => {
        e.preventDefault();
        const recipient = e.target[0].value;
        const amount = e.target[1].value;
        if (!publicKey) {
            setError('Wallet not connected!');
            return;
        }
        if (!recipient || !amount || parseFloat(amount) <= 0) {
            setError('Please enter a valid recipient address and amount.');
            return;
        }
        try {
            // 3. Prepare the transaction
            const recipientPubKey = new PublicKey(recipient);
            const lamports = parseFloat(amount) * LAMPORTS_PER_SOL;

            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: publicKey,
                    toPubkey: recipientPubKey,
                    lamports: lamports,
                })
            );

            // 4. Get the latest blockhash
            const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
            
            // 5. Ask the wallet to sign and send the transaction
            const txSignature = await sendTransaction(transaction, connection);
            
            // 6. Wait for the transaction to be confirmed
            await connection.confirmTransaction({
                signature: txSignature,
                blockhash,
                lastValidBlockHeight
            });

            console.log('Transaction successful:', txSignature);
            // setSignature(txSignature);

        } catch (err) {
            console.error('Transaction failed:', err);
            // setError(err.message || 'An error occurred while sending the transaction.');
        }
        // Logic to handle the transfer of SOL goes here

        console.log(`Transferring ${amount} SOL to ${recipient}`);
    };
    return (
        <div className="w-full h-full container">
            <h2 className="text-4xl font-bold">Send Solana</h2>
            <form onSubmit={(e) => {handleTransfer(e)}} className="flex justify-center items-center flex-col gap-5 w-[50%] h-[30%] p-5 bg-gray-500 rounded-2xl">
                <input type="text" placeholder="Recipient Address" className="bg-gray-600"/>
                <input type="text" placeholder="Amount in SOL" className="bg-gray-600"/>
                <div className="flex gap-5">
                <button type="submit">Send</button>
                    <NavLink to="/">
                        <button>Back</button>
                    </NavLink>
                </div>
            </form>
        </div>
    );
}

export default Transfer;
