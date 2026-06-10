const text='💖 Happy Birthday Bhavya Chello! Wishing you happiness, success, smiles and lots of love! 🎂✨🥰';
let i=0;
function typeWriter(){
 if(i<text.length){
  document.getElementById('typing').innerHTML += text.charAt(i);
  i++;
  setTimeout(typeWriter,50);
 }
}
typeWriter();

window.onload=()=>{
 confetti({particleCount:250,spread:180});
}

function celebrate(){
 confetti({particleCount:500,spread:360});
 alert('🎉 Happy Birthday Bhavya Chello ❤️');
}
