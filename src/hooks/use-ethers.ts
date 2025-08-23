'use client';

import { useState, useEffect, useCallback } from 'react';
import { ethers, BrowserProvider, Contract, JsonRpcSigner } from 'ethers';
import { useToast } from './use-toast';
import { CONTRACT_ADDRESS, ABI } from '@/lib/constants';

// The issuer address is now managed via an environment variable
const ISSUER_ADDRESS = process.env.NEXT_PUBLIC_ISSUER_ADDRESS;

export function useEthers() {
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(false);
  const [isIssuer, setIsIssuer] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(browserProvider);
    } else {
        // If MetaMask is not installed, we can't do anything.
        // The UI will show a "MetaMask Not Found" message.
        console.log("MetaMask is not installed.");
    }
  }, []);

  const getIssuerStatus = useCallback(async (issuerAddress: string, p?: BrowserProvider): Promise<boolean> => {
    const currentProvider = p || provider;
    if (!currentProvider) return false;
    const readOnlyContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, currentProvider);
    try {
      const isRegistered = await readOnlyContract.isIssuer(issuerAddress);
      return isRegistered;
    } catch (error) {
      console.error('Could not get issuer status:', error);
      return false;
    }
  }, [provider]);
  
  const connectWallet = useCallback(async () => {
    if (!provider) {
      toast({ variant: 'destructive', title: 'Error', description: 'MetaMask is not installed.' });
      return;
    }
    setLoading(true);
    try {
      const accounts = await provider.send('eth_requestAccounts', []);
      if (accounts.length > 0) {
        const newAccount = accounts[0];
        const newSigner = await provider.getSigner();
        const newContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, newSigner);
        
        setAccount(newAccount);
        setSigner(newSigner);
        setContract(newContract);

        const registered = await getIssuerStatus(newAccount, provider);
        setIsIssuer(registered);

        toast({ title: 'Wallet Connected', description: `Connected to account: ${newAccount.substring(0,6)}...${newAccount.substring(38)}` });
      } else {
        toast({ variant: 'destructive', title: 'Connection Failed', description: 'No accounts found. Please unlock MetaMask.' });
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      toast({ variant: 'destructive', title: 'Connection Failed', description: 'Could not connect to wallet. Please try again.' });
    } finally {
      setLoading(false);
    }
  }, [provider, toast, getIssuerStatus]);

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setSigner(null);
    setContract(null);
    setIsIssuer(false);
    toast({ title: 'Logged Out', description: 'You have been successfully disconnected.' });
  }, [toast]);

  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        // MetaMask is locked or the user has disconnected all accounts
        disconnectWallet();
      } else if (accounts[0] !== account) {
        // User has switched accounts, reconnect to the new account
        connectWallet();
      }
    };
    
    // The event listener should be attached to window.ethereum
    if (window.ethereum) {
        window.ethereum.on('accountsChanged', handleAccountsChanged);
    }

    return () => {
      // Clean up the listener when the component unmounts
      if (window.ethereum && (window.ethereum as any).removeListener) {
          (window.ethereum as any).removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, [account, connectWallet, disconnectWallet]);

  const performTransaction = useCallback(async (action: (contract: Contract) => Promise<ethers.ContractTransactionResponse>, actionName: string) => {
    if (!signer || !contract) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please connect your wallet first.' });
      return false;
    }
    setLoading(true);
    try {
      const contractWithSigner = contract.connect(signer) as Contract;
      const tx = await action(contractWithSigner);
      toast({ title: 'Transaction Sent', description: `Waiting for ${actionName} confirmation...` });
      await tx.wait();
      toast({ title: 'Success', description: `${actionName} completed successfully.` });
      return true;
    } catch (error: any) {
      console.error(`${actionName} Error:`, error);
      toast({ variant: 'destructive', title: `${actionName} Failed`, description: error.reason || error.message || 'An unknown error occurred.' });
      return false;
    } finally {
      setLoading(false);
    }
  }, [contract, signer, toast]);
  
  const registerAsIssuer = useCallback(() => {
    if(!signer) return Promise.resolve(false);
    return performTransaction(
      (contractWithSigner) => contractWithSigner.registerIssuer(signer.address),
      'Issuer Registration'
    );
  }, [performTransaction, signer]);

  const issueCredential = useCallback((credentialHash: string) => {
    return performTransaction(
      (contractWithSigner) => contractWithSigner.issueCredential(credentialHash),
      'Credential Issuance'
    );
  }, [performTransaction]);

  const verifyCredential = useCallback(async (credentialHash: string): Promise<string | null> => {
    if (!provider) return null;
    const readOnlyContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    try {
      const issuerAddress = await readOnlyContract.verifyCredential(credentialHash);
      return issuerAddress;
    } catch (error) {
      console.error('Verification error:', error);
      return null;
    }
  }, [provider]);

  return { provider, signer, account, contract, loading, connectWallet, registerAsIssuer, issueCredential, verifyCredential, getIssuerStatus, isIssuer, disconnectWallet };
}
