let inputSlider=document.getElementById("inputSlider");
let sliderValue=document.getElementById("sliderValue");
let passBox=document.getElementById("passBox");
let lowercase=document.getElementById("lowercase");
let uppercase=document.getElementById("uppercase");
let numbers=document.getElementById("numbers");
let symbols=document.getElementById("symbols");
let genBtn=document.getElementById("genBtn");
let copyIcon=document.getElementById("copyIcon");
let copyMsg=document.getElementById("copyMsg");
let allCheckBox=document.querySelectorAll("input[type=checkbox]");
let strength=document.getElementById("strength");
let indicator=document.getElementById("indicator");




//Showing input slider value
sliderValue.textContent=inputSlider.value;
inputSlider.addEventListener('input',()=>{
    sliderValue.textContent=inputSlider.value;
    generatePassword();
});
genBtn.addEventListener('click',()=>{
    passBox.value=generatePassword();

});
let lowerChars="abcdefghijklmnopqrstuvwxyz";
let upperChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let AllNumbers="0123456789";
let AllSymbols="!@#$%^&*()_+{}[]|:;<>?/.,~`";




//function to generate password
function generatePassword(){
    let genPassword="";
    let allChars="";
    allChars+=lowercase.checked ? lowerChars :"";
    allChars+=uppercase.checked ? upperChars :"";
    allChars+=numbers.checked ? AllNumbers :"";
    allChars+=symbols.checked ? AllSymbols :"";

    if(allChars=="" || allChars.length==0){
        return genPassword;
    }


    let i=1;
    while(i<=inputSlider.value){
        genPassword+=allChars.charAt(Math.floor(Math.random()*allChars.length));
        i++;
    }
    
    return genPassword;
}

copyIcon.addEventListener('click',()=>{
    if(passBox.value!="" && passBox.value.length>=1){
        navigator.clipboard.writeText(passBox.value);
        copyIcon.title="Password Copied";
        
        copyMsg.classList.add("active");
        setTimeout(()=>{
            copyMsg.classList.remove("active");
        },2000);
    }
});