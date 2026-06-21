// Firebase config (هتحطي بياناتك هنا)
const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT",
storageBucket: "YOUR_PROJECT.appspot.com",
messagingSenderId: "XXXX",
appId: "XXXX"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const storage = firebase.storage();

function uploadProduct(){

const name = document.getElementById("name").value;
const category = document.getElementById("category").value;
const price = document.getElementById("price").value;
const image = document.getElementById("image").files[0];

if(!name || !image) return alert("املئي البيانات");

const uploadTask = storage.ref('products/' + image.name).put(image);

uploadTask.on("state_changed",

(snapshot)=>{},

(error)=>{alert(error.message);},

()=>{

uploadTask.snapshot.ref.getDownloadURL().then((url)=>{

db.collection("products").add({
name,
category,
price,
image:url,
createdAt: Date.now()
});

alert("تم إضافة المنتج بنجاح 🎉");

});

}

);

}