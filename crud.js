const inp=document.querySelector("#inp")
const add=document.querySelector("#creat");
const read=document.querySelector("#read");
const update=document.querySelector("#update");
const delet=document.querySelector("#delet");
const ul=document.querySelector("ul")

let liList =[];
let selectli = null;
var li = null;
//Shivam 
inp.addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z\s]/g, "");
});


add.addEventListener("click" ,function(){
    if(inp.value.trim() === ''){}
    else{
        li = document.createElement('li');
        li.textContent=inp.value;
        li.addEventListener("click",function(){ 
           if(selectli === ''){
                selectli.style.backgroundColor = "";
           }
           selectli = this;
           this.style.backgroundColor="pink";

        });

        ul.appendChild(li);
        liList.push(li);
        inp.value = '';
    }
});

         
delet.addEventListener("click",function(){
    if(selectli){
        ul.removeChild(selectli);
        liList = liList.filter(item => item !== selectli);
        selectli.style.backgroundColor = "";
        selectli = null;
    }
});

update.addEventListener("click",function(){
    if(selectli && inp.value.trim() !== ''){
        // change text in DOM
        selectli.textContent=inp.value;
        //change in liList array
        let index = liList.indexOf(selectli);
        if(index !== -1){
            liList[index].textContent = inp.value;
        }
        inp.value='';

        selectli.style.backgroundColor = "";
        selectli= null;
    }
});


read.addEventListener("click",function(){
    if(selectli){
        let index = liList.indexOf(selectli);
        let message =liList.at(index).textContent;
        alert(message);
        selectli.style.backgroundColor="";
        selectli = null;
    }
});