'use client';

import { useState, useEffect, useCallback } from 'react';
import { ethers, BrowserProvider, Contract, JsonRpcSigner } from 'ethers';
import { useToast } from './use-toast';
import { CONTRACT_ADDRESS, ABI } from '@/lib/constants';

export function useEthers() {
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(false);
  const [isIssuer, setIsIssuer] = useState(false);
  const { toast } = useToast();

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

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setSigner(null);
    // Keep contract instance but without a signer
    if (provider) {
        const readOnlyContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
        setContract(readOnlyContract);
    } else {
        setContract(null);
    }
    setIsIssuer(false);
    toast({ title: 'Logged Out', description: 'You have been successfully disconnected.' });
  }, [toast, provider]);

  const handleAccountsChanged = useCallback(async (accounts: string[]) => {
      setLoading(true);
      if (accounts.length === 0) {
          disconnectWallet();
      } else {
          const newAccount = accounts[0];
          if (provider) {
              const newSigner = await provider.getSigner();
              const newContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, newSigner);
              const registered = await getIssuerStatus(newAccount, provider);
              
              setAccount(newAccount);
              setSigner(newSigner);
              setContract(newContract);
              setIsIssuer(registered);
              toast({ title: 'Account Switched', description: `Connected to ${newAccount.substring(0,6)}...${newAccount.substring(38)}` });
          }
      }
      setLoading(false);
  }, [disconnectWallet, getIssuerStatus, provider, toast]);

  useEffect(() => {
    const initProvider = async () => {
        if (typeof window.ethereum !== 'undefined') {
            const browserProvider = new ethers.BrowserProvider(window.ethereum);
            setProvider(browserProvider);
            const readOnlyContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, browserProvider);
            setContract(readOnlyContract);
        } else {
            console.log("MetaMask is not installed.");
        }
    };

    initProvider();
    
    if (window.ethereum) {
        window.ethereum.on('accountsChanged', handleAccountsChanged);
    }

    return () => {
        if (window.ethereum && (window.ethereum as any).removeListener) {
            (window.ethereum as any).removeListener('accountsChanged', handleAccountsChanged);
        }
    };
  }, [handleAccountsChanged]);
  
  const connectWallet = useCallback(async () => {
    if (!provider) {
      toast({ variant: 'destructive', title: 'Error', description: 'MetaMask is not installed.' });
      return;
    }
    setLoading(true);
    try {
      const accounts = await provider.send('eth_requestAccounts', []);
      await handleAccountsChanged(accounts);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      toast({ variant: 'destructive', title: 'Connection Failed', description: 'Could not connect to wallet.' });
    } finally {
      setLoading(false);
    }
  }, [provider, toast, handleAccountsChanged]);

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
      
      const receipt = await tx.wait();

      if (actionName === 'Issuer Registration') {
        const registered = await getIssuerStatus(signer.address);
        setIsIssuer(registered);
      }
      
      toast({ title: 'Success', description: `${actionName} completed successfully.` });
      return true;
    } catch (error: any) {
      console.error(`${actionName} Error:`, error);
      toast({ variant: 'destructive', title: `${actionName} Failed`, description: error.reason || error.message || 'An unknown error occurred.' });
      return false;
    } finally {
      setLoading(false);
    }
  }, [contract, signer, toast, getIssuerStatus]);
  
  const registerAsIssuer = useCallback(() => {
    if(!signer) {
        toast({variant: 'destructive', title: 'Error', description: 'Please connect your wallet first.'})
        return Promise.resolve(false);
    };
    return performTransaction(
      (contractWithSigner) => contractWithSigner.registerIssuer(signer.address),
      'Issuer Registration'
    );
  }, [performTransaction, signer, toast]);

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

  return { provider, signer, account, contract, loading, isIssuer, connectWallet, disconnectWallet, registerAsIssuer, issueCredential, verifyCredential, getIssuerStatus };
}
