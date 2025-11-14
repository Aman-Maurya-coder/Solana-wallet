import React, { useState, useEffect } from "react";
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import "@solana/wallet-adapter-react-ui/styles.css";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { NavLink } from "react-router-dom";

export function Home() {
    const {connection} = useConnection();
    const [solBalance, setSolBalance] = useState(0);
    const { connected,publicKey, wallet } = useWallet();
    useEffect(() => {
        if (publicKey) {
            connection.getBalance(publicKey).then(balance => {
                setSolBalance(balance / LAMPORTS_PER_SOL);
            });
        }
    }, [publicKey, connection]);

    
    return (
        <>
            <div className="container mx-auto text-center mt-10">
                <h1 className="text-3xl font-bold mb-6">Welcome to My Solana Wallet</h1>
                <WalletMultiButton />
                {connected && (
                    <div className="flex justify-center items-center flex-col gap-3">
                    <div>
                        <p>Connected Wallet: {wallet?.adapter.name}</p>
                        <p>Ballance: {solBalance.toFixed(4)}</p>
                    </div>
                    <div className="flex gap-5">
                        <NavLink to="/transfer">
                            <button>Send Solana</button>
                        </NavLink>
                        <NavLink to="/swap">
                            <button>Swap</button>
                        </NavLink>
                    </div>
                </div>
                )}
            </div>
        </>
    );
}


