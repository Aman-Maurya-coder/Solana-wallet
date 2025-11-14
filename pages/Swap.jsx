import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { VersionedTransaction, LAMPORTS_PER_SOL } from "@solana/web3.js";
import React, { FC, useCallback, useState } from "react";
import { Buffer } from 'buffer';
import { NavLink } from "react-router-dom";

const SOL_MINT = "So11111111111111111111111111111111111111112"; // This is wrapped SOL
const USDC_MINT = "Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr"; // Devnet USDC

function Swap() {
    const { connection } = useConnection();
    const { publicKey, sendTransaction } = useWallet();

    const handleSwap = useCallback(async (e) => {
        e.preventDefault();
        const amount = e.target[0].value;

        // --- 1. Guard clauses and State Reset ---
        if (!publicKey) {
            setError("Wallet not connected!");
            return;
        }
        if (!amount || parseFloat(amount) <= 0) {
            setError("Please enter a valid amount.");
            return;
        }

        try {
            // --- 2. Get a Quote from Jupiter API ---
            console.log("Fetching quote...");
            const lamports = parseFloat(amount) * LAMPORTS_PER_SOL;

            const orderResponse = await (
                await fetch(
                    `https://lite-api.jup.ag/ultra/v1/order?inputMint=${SOL_MINT}&outputMint=${USDC_MINT}&amount=${lamports}&taker=${publicKey.toBase58()}`
                )
            ).json();

            if (!orderResponse) {
                throw new Error("Failed to get a quote from Jupiter.");
            }
            console.log("Quote received:", orderResponse);
            const transactionBase64 = orderResponse.transaction

            const transaction = VersionedTransaction.deserialize(Buffer.from(transactionBase64, 'base64'));
            transaction.sign([wallet]);
            const signedTransaction = Buffer.from(transaction.serialize()).toString('base64');
            // --- 3. Get the Swap Transaction from Jupiter API ---

            const swapTransaction = await (
                await fetch('https://lite-api.jup.ag/ultra/v1/execute', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        signedTransaction: signedTransaction,
                        requestId: orderResponse.requestId,
                    }),
                })
            ).json();

            if (!swapTransaction) {
                throw new Error("Failed to get swap transaction.");
            }
            console.log("Swap transaction received.");

            if (executeResponse.status === "Success") {
                console.log('Swap successful:', JSON.stringify(executeResponse, null, 2));
                console.log(`https://solscan.io/tx/${executeResponse.signature}`);
            } else {
                console.error('Swap failed:', JSON.stringify(executeResponse, null, 2));
                console.log(`https://solscan.io/tx/${executeResponse.signature}`);
            }
            // --- 5. Confirm the Transaction ---
            const { blockhash, lastValidBlockHeight } =
                await connection.getLatestBlockhash();
            await connection.confirmTransaction({
                signature: txSignature,
                blockhash,
                lastValidBlockHeight,
            });

            console.log("Swap successful:", txSignature);
        } catch (err) {
            console.error("Swap failed:", err);
        }
    }, [publicKey, connection, sendTransaction]);
    return (
        <div className="container w-full h-full">
            <h2 className="text-4xl font-bold">Send Solana</h2>
            <form
                onSubmit={(e) => {
                    handleSwap(e);
                }}
                className="flex justify-center items-center flex-col gap-5 bg-gray-500 px-3 py-2 w-[50%] h-[30%] rounded-2xl"
            >
                {/* <input type="text" placeholder="Recipient Address" /> */}
                <input type="text" placeholder="Amount in SOL" className="bg-gray-600"/>
                <div className="flex gap-5">
                    <button type="submit">Swap</button>
                    <NavLink to="/">
                        <button>Back</button>
                    </NavLink>
                </div>
            </form>
        </div>
    );
}

export default Swap;
