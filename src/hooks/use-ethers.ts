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
  const [loading, setLoading] = useState(true);
  const [isIssuer, setIsIssuer] = useState(false);
  const { toast } = useToast();

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setSigner(null);
    setIsIssuer(false);
    setLoading(false);
    toast({ title: 'Logged Out', description: 'You have been successfully disconnected.' });
  },[toast]);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      toast({ variant: 'destructive', title: 'Error', description: 'MetaMask is not installed.' });
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send('eth_requestAccounts', []);
      if(accounts.length > 0) {
        const newAccount = accounts[0];
        const newSigner = await browserProvider.getSigner();
        setProvider(browserProvider);
        setAccount(newAccount);
        setSigner(newSigner);
        setIsIssuer(newAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
        setContract(new ethers.Contract(CONTRACT_ADDRESS, ABI, newSigner));
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      toast({ variant: 'destructive', title: 'Connection Failed', description: 'Could not connect to wallet.' });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    const initEthers = async () => {
      if (typeof window.ethereum !== 'undefined') {
        const browserProvider = new ethers.BrowserProvider(window.ethereum);
        setProvider(browserProvider);
        const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, ABI, browserProvider);
        setContract(contractInstance);

        try {
          const accounts = await browserProvider.send("eth_accounts", []);
          if (accounts.length > 0) {
            const currentAccount = accounts[0];
            const currentSigner = await browserProvider.getSigner();
            setAccount(currentAccount);
            setSigner(currentSigner);
            setIsIssuer(currentAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
            setContract(new ethers.Contract(CONTRACT_ADDRESS, ABI, currentSigner));
          }
        } catch (error) {
          console.error("Could not fetch accounts on load:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    
    initEthers();
  }, []);

  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length > 0) {
        const newAccount = accounts[0];
        setAccount(newAccount);
        if(provider) {
            provider.getSigner().then(signer => {
              setSigner(signer);
              setIsIssuer(newAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
              setContract(new ethers.Contract(CONTRACT_ADDRESS, ABI, signer));
            });
        }
      } else {
        disconnectWallet();
      }
    };
    
    if (window.ethereum) {
        window.ethereum.on('accountsChanged', handleAccountsChanged);
    }

    return () => {
      if (window.ethereum?.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, [provider, disconnectWallet]);

  const performTransaction = useCallback(async (action: (contractWithSigner: Contract) => Promise<ethers.ContractTransactionResponse>, actionName: string) => {
    if (!signer || !contract) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please connect your wallet first.' });
      return false;
    }
    setLoading(true);
    try {
      const tx = await action(contract);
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
    // For read-only calls, we can use the provider-connected contract instance
    const readOnlyContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    try {
      const issuerAddress = await readOnlyContract.verifyCredential(credentialHash);
      return issuerAddress;
    } catch (error) {
      console.error('Verification error:', error);
      return null;
    }
  }, [contract, provider]);

  const getIssuerStatus = useCallback(async (issuerAddress: string): Promise<boolean> => {
     if (!contract) return false;
     const readOnlyContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    try {
      const isRegistered = await readOnlyContract.isIssuer(issuerAddress);
      return isRegistered;
    } catch (error) {
      console.error('Could not get issuer status:', error);
      return false;
    }
  }, [contract, provider]);


  return { provider, signer, account, contract, loading, connectWallet, registerAsIssuer, issueCredential, verifyCredential, getIssuerStatus, isIssuer, disconnectWallet };
}
