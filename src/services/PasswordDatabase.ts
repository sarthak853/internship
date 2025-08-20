import CryptoJS from 'crypto-js';

// Generate UUID using CryptoJS
const generateUUID = () => {
  const randomBytes = CryptoJS.lib.WordArray.random(16);
  const hexString = randomBytes.toString();
  return [
    hexString.substr(0, 8),
    hexString.substr(8, 4),
    '4' + hexString.substr(13, 3),
    ((parseInt(hexString.substr(16, 1), 16) & 0x3) | 0x8).toString(16) + hexString.substr(17, 3),
    hexString.substr(20, 12)
  ].join('-');
};

interface StoredPassword {
  id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category?: string;
  createdAt: number;
  updatedAt: number;
}

interface PasswordEntry {
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category?: string;
}

class PasswordDatabase {
  private static instance: PasswordDatabase;
  private masterKey: string | null = null;
  private passwords: StoredPassword[] = [];
  private storageKey = 'datavue_password_db';
  
  private constructor() {
    // Private constructor to enforce singleton pattern
  }

  public static getInstance(): PasswordDatabase {
    if (!PasswordDatabase.instance) {
      PasswordDatabase.instance = new PasswordDatabase();
    }
    return PasswordDatabase.instance;
  }

  /**
   * Initialize the password database with a master password
   */
  public initialize(masterPassword: string): boolean {
    try {
      // Generate a key from the master password
      this.masterKey = CryptoJS.SHA256(masterPassword).toString();
      
      // Try to load existing data
      const storedData = localStorage.getItem(this.storageKey);
      
      if (storedData) {
        // If data exists, try to decrypt it
        try {
          const decrypted = CryptoJS.AES.decrypt(storedData, this.masterKey).toString(CryptoJS.enc.Utf8);
          if (decrypted) {
            this.passwords = JSON.parse(decrypted);
            return true;
          }
        } catch (error) {
          console.error('Failed to decrypt password database:', error);
          return false;
        }
      } else {
        // No existing data, create a new database
        this.passwords = [];
        this.saveToStorage();
        return true;
      }
    } catch (error) {
      console.error('Failed to initialize password database:', error);
      return false;
    }
    
    return false;
  }

  /**
   * Check if the database is unlocked
   */
  public isUnlocked(): boolean {
    return this.masterKey !== null;
  }

  /**
   * Lock the database
   */
  public lock(): void {
    this.masterKey = null;
    this.passwords = [];
  }

  /**
   * Add a new password entry
   */
  public addPassword(entry: PasswordEntry): StoredPassword | null {
    if (!this.isUnlocked()) return null;

    const newPassword: StoredPassword = {
      id: generateUUID(),
      ...entry,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    this.passwords.push(newPassword);
    this.saveToStorage();
    return newPassword;
  }

  /**
   * Update an existing password entry
   */
  public updatePassword(id: string, updates: Partial<PasswordEntry>): StoredPassword | null {
    if (!this.isUnlocked()) return null;

    const index = this.passwords.findIndex(p => p.id === id);
    if (index === -1) return null;

    const updatedPassword = {
      ...this.passwords[index],
      ...updates,
      updatedAt: Date.now()
    };

    this.passwords[index] = updatedPassword;
    this.saveToStorage();
    return updatedPassword;
  }

  /**
   * Delete a password entry
   */
  public deletePassword(id: string): boolean {
    if (!this.isUnlocked()) return false;

    const initialLength = this.passwords.length;
    this.passwords = this.passwords.filter(p => p.id !== id);
    
    if (this.passwords.length !== initialLength) {
      this.saveToStorage();
      return true;
    }
    
    return false;
  }

  /**
   * Get all password entries
   */
  public getAllPasswords(): StoredPassword[] {
    if (!this.isUnlocked()) return [];
    return [...this.passwords];
  }

  /**
   * Get a specific password entry by ID
   */
  public getPasswordById(id: string): StoredPassword | null {
    if (!this.isUnlocked()) return null;
    return this.passwords.find(p => p.id === id) || null;
  }

  /**
   * Search passwords by query
   */
  public searchPasswords(query: string): StoredPassword[] {
    if (!this.isUnlocked() || !query) return [];
    
    const lowerQuery = query.toLowerCase();
    return this.passwords.filter(p => 
      p.title.toLowerCase().includes(lowerQuery) ||
      p.username.toLowerCase().includes(lowerQuery) ||
      (p.url && p.url.toLowerCase().includes(lowerQuery)) ||
      (p.notes && p.notes.toLowerCase().includes(lowerQuery)) ||
      (p.category && p.category.toLowerCase().includes(lowerQuery))
    );
  }

  /**
   * Change the master password
   */
  public changeMasterPassword(currentPassword: string, newPassword: string): boolean {
    // First verify the current password
    const currentKey = CryptoJS.SHA256(currentPassword).toString();
    if (currentKey !== this.masterKey) return false;
    
    // Set the new master key
    this.masterKey = CryptoJS.SHA256(newPassword).toString();
    
    // Save with the new key
    return this.saveToStorage();
  }

  /**
   * Save the password database to storage
   */
  private saveToStorage(): boolean {
    if (!this.isUnlocked()) return false;
    
    try {
      const data = JSON.stringify(this.passwords);
      const encrypted = CryptoJS.AES.encrypt(data, this.masterKey!).toString();
      localStorage.setItem(this.storageKey, encrypted);
      return true;
    } catch (error) {
      console.error('Failed to save password database:', error);
      return false;
    }
  }
}

export default PasswordDatabase.getInstance();