const admin = require('firebase-admin');
const path = require('path');

// Initialize Firebase Admin SDK
const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
try {
  const serviceAccount = require(serviceAccountPath);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} catch (e) {
  console.error('Error loading service account key. Make sure serviceAccountKey.json exists in the project root.');
  console.error('Download it from: Firebase Console > Project Settings > Service Accounts > Generate new private key');
  process.exit(1);
}

const db = admin.firestore();
const auth = admin.auth();

// Admin credentials
const adminEmail = 'admin@resumepro.com';
const adminPassword = 'Admin@123456'; // Change this to a secure password
const adminName = 'Admin User';

async function setupAdmin() {
  try {
    console.log('🔧 Setting up admin account...\n');

    // Create auth user
    console.log('1️⃣  Creating Firebase Auth user...');
    const userRecord = await auth.createUser({
      email: adminEmail,
      password: adminPassword,
      displayName: adminName
    });
    console.log('✅ Auth user created:', userRecord.uid);

    // Create admin document in Firestore
    console.log('\n2️⃣  Adding admin role to Firestore...');
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      email: adminEmail,
      name: adminName,
      role: 'admin',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log('✅ Firestore document created\n');

    // Display credentials
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✨ ADMIN ACCOUNT CREATED SUCCESSFULLY!\n');
    console.log('📧 Email:    ' + adminEmail);
    console.log('🔑 Password: ' + adminPassword);
    console.log('\n🌐 Login URL: https://portfolio-f041d.web.app');
    console.log('📊 Admin Dashboard: https://portfolio-f041d.web.app/admin.html');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up admin:', error.message);
    process.exit(1);
  }
}

setupAdmin();
