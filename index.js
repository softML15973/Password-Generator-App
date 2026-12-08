const characters = [
  // Lowercase letters
  'a','b','c','d','e','f','g','h','i','j','k','l','m',
  'n','o','p','q','r','s','t','u','v','w','x','y','z',

  // Uppercase letters
  'A','B','C','D','E','F','G','H','I','J','K','L','M',
  'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',

  // Digits
  '0','1','2','3','4','5','6','7','8','9',

  // Symbols (with and without Shift)
  '`','~','!','@','#','$','%','^','&','*','(',')',
  '-','_','=','+','[','{',']','}','\\','|',
  ';',':','\'','"',',','<','.','>','/','?'
];

const pass1 = document.getElementById("pass1");
const pass2 = document.getElementById("pass2");
const passBtn = document.getElementsByTagName("button")[0];
passBtn.addEventListener("click", ()=>{
  pass1.textContent = "";
  pass2.textContent = "";
  for (let index = 0; index < 15; index++) {
    pass1.textContent += characters[Math.floor(Math.random()*characters.length)];
    pass2.textContent += characters[Math.floor(Math.random()*characters.length)];
  }
});