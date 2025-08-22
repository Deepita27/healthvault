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

  const handleAccountsChanged = useCallback(
    (accounts: string[]) => {
      setLoading(true);
      if (accounts.length > 0) {
        const newAccount = accounts[0];
        setAccount(newAccount);
        setIsIssuer(newAccount.toLowerCase() === ISSUER_ADDRESS.toLowerCase());
        if (provider) {
          provider.getSigner().then(setSigner);
        }
        toast({ title: 'Account Switched', description: `Connected to ${newAccount}` });
      } else {
        setAccount(null);
        setSigner(null);
        setIsIssuer(false);
        toast({ title: 'Disconnected', description: 'Your wallet has been disconnected.' });
      }
      setLoading(false);
    },
    [provider, toast]
  );
  
  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setSigner(null);
    setIsIssuer(false);
    toast({ title: 'Logged Out', description: 'You have been successfully disconnected.' });
  },[toast]);

  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(browserProvider);
      const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, ABI, browserProvider);
      setContract(contractInstance);

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      
      // Check for existing connection but don't auto-connect visuals
      browserProvider
        .send('eth_accounts', [])
        .then((accounts) => {
          if (accounts.length > 0) {
            setAccount(accounts[0]);
            setIsIssuer(accounts[0].toLowerCase() === ISSUER_ADDRESS.toLowerCase());
            browserProvider.getSigner().then(setSigner);
          }
        })
        .catch((err) => console.error('Failed to fetch accounts on load:', err))
        .finally(() => setLoading(false));


      return () => {
        if (window.ethereum) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        }
      };
    } else {
      console.log('MetaMask not detected.');
      toast({ variant: 'destructive', title: 'Setup Required', description: 'Please install MetaMask to use this application.' });
      setLoading(false);
    }
  }, [handleAccountsChanged, toast]);

  const connectWallet = useCallback(async () => {
    if (!provider) {
      toast({ variant: 'destructive', title: 'Error', description: 'MetaMask is not installed.' });
      return;
    }
    setLoading(true);
    try {
      const accounts = await provider.send('eth_requestAccounts', []);
      if(accounts.length > 0) {
        handleAccountsChanged(accounts);
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      toast({ variant: 'destructive', title: 'Connection Failed', description: 'Could not connect to wallet.' });
    } finally {
      setLoading(false);
    }
  }, [provider, toast, handleAccountsChanged]);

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


  return { provider, signer, account, contract, loading, connectWallet, registerAsIssuer, issueCredential, verifyCredential, getIssuerStatus, isIssuer, disconnectWallet };
}
