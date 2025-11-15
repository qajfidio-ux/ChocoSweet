import { Injectable } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  UserCredential,
  onAuthStateChanged,
} from '@angular/fire/auth';
import {
  Firestore,
  doc,
  setDoc,
  getDoc,
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private auth: Auth, private firestore: Firestore) {}

  // Register a new user
  async register(
    email: string,
    password: string,
    fullName: string,
    photoFile: File | null,
    contactNumber?: string
  ): Promise<UserCredential> {
    let photoURL = 'assets/images/default-avatar.png';

    if (photoFile) {
      photoURL = await this.convertToBase64(photoFile);
    }

    const userCredential = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password
    );
    const user = userCredential.user;

    await updateProfile(user, {
      displayName: fullName,
    });

    const userRef = doc(this.firestore, `users/${user.uid}`);
    await setDoc(userRef, {
      uid: user.uid,
      fullName,
      email,
      contactNumber: contactNumber || '',
      photoURL,
      createdAt: new Date(),
    });

    return userCredential;
  }

  private convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Get user profile by UID
  async getUserProfile(uid: string) {
    const userRef = doc(this.firestore, `users/${uid}`);
    const snapshot = await getDoc(userRef);
    return snapshot.exists() ? snapshot.data() : null;
  }

  // Logout the current user
  async logout() {
    await signOut(this.auth);
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.auth.currentUser !== null; // Check if a user is currently authenticated
  }
}
