import {firebaseConfig,apiOrigin} from './firebase-config.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
if(firebaseConfig.projectId==='PROJE'||firebaseConfig.apiKey.startsWith('BURAYA'))throw Error('firebase-config.js dosyasını Firebase web ayarlarınla doldur.');
export const auth=getAuth(initializeApp(firebaseConfig));
export {onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut};
export async function api(path,method='GET',body){if(!auth.currentUser)throw Error('Giriş yapmalısın.');const token=await auth.currentUser.getIdToken();const res=await fetch(apiOrigin+'/api'+path,{method,headers:{Authorization:'Bearer '+token,...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});let out;try{out=await res.json()}catch{throw Error('API yanıt vermiyor ('+res.status+').')}if(!res.ok)throw Error(out.error||'İşlem başarısız');return out;}
