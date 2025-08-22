'use client';

import { useState, useEffect, useCallback } from 'react';
import { ethers, BrowserProvider, Contract, JsonRpcSigner } from 'ethers';
import { useToast } from './use-toast';
import { CONTRACT_ADDRESS, ABI, ISSUER_ADDRESS } from '@/lib/constants';

export function useEthers() {
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(false);
  const [isIssuer, setIsIssuer] = useState(false);
  const { toast } = useToast();

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setSigner(null);
    setIsIssuer(false);
    toast({ title: 'Disconnected', description: 'You have been logged out.' });
  },[toast]);

  const handleAccountsChanged = useCallback(async (accounts: string[]) => {
    if (accounts.length > 0 && provider) {
        const newAccount = accounts[0];
        setAccount(newAccount);
        const newSigner = await provider.getSigner();
        setSigner(newSigner);
        setIsIssuer(newAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
    } else {
        disconnectWallet();
    }
  }, [provider, disconnectWallet]);

  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(browserProvider);
      const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, ABI, browserProvider);
      setContract(contractInstance);

      window.ethereum.on('accountsChanged', handleAccountsChanged);

      (async () => {
        const accounts = await browserProvider.listAccounts();
         if (accounts.length > 0) {
           const signerInstance = await browserProvider.getSigner();
           const currentAccount = signerInstance.address;
           setSigner(signerInstance);
           setAccount(currentAccount);
           setIsIssuer(currentAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
        }
      })();


      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      };

    } else {
      console.log('MetaMask not detected.');
    }
  }, [handleAccountsChanged]);

  const connectWallet = useCallback(async () => {
    if (!provider) {
      toast({ variant: 'destructive', title: 'Error', description: 'MetaMask is not installed.' });
      return;
    }
    setLoading(true);
    try {
      const accounts = await provider.send('eth_requestAccounts', []);
      if (accounts.length > 0) {
        const signerInstance = await provider.getSigner();
        const newAccount = signerInstance.address;
        setSigner(signerInstance);
        setAccount(newAccount);
        setIsIssuer(newAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
        toast({ title: 'Success', description: `Wallet connected: ${newAccount}` });
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      toast({ variant: 'destructive', title: 'Connection Failed', description: 'Could not connect to wallet.' });
    } finally {
      setLoading(false);
    }
  }, [provider, toast]);

  const performTransaction = useCallback(async (action: (contractWithSigner: Contract) => Promise<ethers.ContractTransactionResponse>, actionName: string) => {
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
    if (!contract) return null;
    try {
      const issuerAddress = await contract.verifyCredential(credentialHash);
      return issuerAddress;
    } catch (error) {
      console.error('Verification error:', error);
      return null;
    }
  }, [contract]);

  const getIssuerStatus = useCallback(async (issuerAddress: string): Promise<boolean> => {
    if (!contract) return false;
    try {
      const isRegistered = await contract.isIssuer(issuerAddress);
      return isRegistered;
    } catch (error) {
      console.error('Could not get issuer status:', error);
      return false;
    }
  }, [contract]);


  return { provider, signer, account, contract, loading, connectWallet, registerAsIssuer, issueCredential, verifyCredential, getIssuerStatus, disconnectWallet, isIssuer };
}
