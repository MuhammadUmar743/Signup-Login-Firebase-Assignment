//  Setting up firebase with our website
 const firebaseApp = firebase.initializeApp({
    apiKey: "AIzaSyAwAxRH-D_9DrnPHLHDU_Kk_Cn6B00mn-w",
  authDomain: "authentication-form-e041f.firebaseapp.com",
  projectId: "authentication-form-e041f",
  storageBucket: "authentication-form-e041f.firebasestorage.app",
  messagingSenderId: "1068567556267",
  appId: "1:1068567556267:web:25ed56574c9c66b38247ee"
  });
   const db = firebaseApp.firestore();
   const auth = firebaseApp.auth();

//    Signup function
const signUp=()=>{
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    console.log(email , password)

    // firebase code
    firebase.auth().createUserWithEmailAndPassword(email , password)
  .then((result) => {
    // Signed up
    document.write("You are Signed Up")
    console.log(result)
    // ...
  })
  .catch((error) => {
   console.log(error.code);
   console.log(error.message);

    // ..
  });
}

// Sign in function
const signIn = ()=>{
      const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    // firebase code
    firebase.auth().signInWithEmailAndPassword(email, password)
  .then((result) => {
    // Signed in
     document.write("You are Signed In")
    console.log(result)
    // ...
  })
  .catch((error) => {
     console.log(error.code);
   console.log(error.message);
  });

}