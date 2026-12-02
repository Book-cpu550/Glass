function secureStore(safeStorage,platform=process.platform){
 function available(){return safeStorage.isEncryptionAvailable()&&!(platform==='linux'&&safeStorage.getSelectedStorageBackend?.()==='basic_text');}
 return {protect(value){if(!available())throw Error(platform==='linux'?'Unlock your GNOME Keyring or KWallet and restart Glass to save sharing invitations and account sessions securely.':'Secure local credential storage is unavailable.');return safeStorage.encryptString(value).toString('base64');},unprotect(value){if(!available())throw Error('Secure local credential storage is unavailable.');return safeStorage.decryptString(Buffer.from(value,'base64'));}};
}
module.exports={secureStore};
