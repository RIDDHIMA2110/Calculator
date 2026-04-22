let btns=document.querySelectorAll(".btns button");
let solve=document.querySelector(".solve h3");
let res=document.querySelector(".solve p");
let history=document.querySelector(".history button");
let saveArr=JSON.parse(localStorage.getItem("calcHistory"))|| [];
let exp="";
let result=0;
let his_ul=document.querySelector("#hisData");


const printRes=(exp)=>{
    try{
            result=eval(exp);
            // console.log(result);
            let a=parseFloat(result.toFixed(10));
            res.innerText=a;    
            return a;
        }
        catch{
            res.innerHTML="&nbsp;";
        }
}


function addData(fexp,resValue){
    let li=document.createElement("li");
    let expspan=document.createElement("span");
    expspan.innerText = fexp+"=\n";
    let resspan=document.createElement("span");
    resspan.innerText = resValue;
    resspan.classList.add("result");
    li.dataset.exp=fexp;
    li.dataset.res=resValue;
    li.append(expspan);
    li.append(resspan);
    li.addEventListener("click",function(){
        solve.innerText=this.dataset.exp;
        // console.log(this.dataset.exp);
        res.innerText=this.dataset.res;
        // console.log(this.dataset.res);
        exp=this.dataset.exp;
        printRes(exp);
        // console.log(exp);
    });
    his_ul.append(li);
}

const saveHistory=(exp,res)=>{
    let data=[exp,res];
    saveArr.push(data);
    localStorage.setItem("calcHistory",JSON.stringify(saveArr));
    // console.log(JSON.parse(localStorage.getItem("calcHistory")));
    addData(exp,res);
}


window.addEventListener("load",function(){
    saveArr.forEach(function(item){
        addData(item[0],item[1]);
        // solve.innerText="0";
        // solve.style.visibility="hidden";
        // res.style.visibility="hidden";
        // res.innerText="0";   
    });
});

history.addEventListener("click", function(){
    // console.log("running..");
    if(his_ul.style.display=="none"){
        his_ul.style.display="inline";
    }
    else{
        his_ul.style.display="none";
    }
});




btns.forEach(function(btn){
    btn.addEventListener("click",function(){ 
        // solve.style.visibility="visible";
        // res.style.visibility="visible";
        if(his_ul.style.display=="inline"){
            his_ul.style.display="none";
        }
    if(btn.value=="x"){
        exp=exp.slice(0,-1);
        solve.innerText=exp;
        printRes(exp);
    }
    else if(btn.value=="C"){
        // console.log(btn.value);
        solve.innerText="";
        exp="";
        res.innerText="";
    }
    else if(btn.value=="="){
        
        // console.log(exp);
        if(solve.innerText!=="" && res.innerText!==""){
            saveHistory(exp,result);
        }
        solve.innerText=res.innerText;
        res.innerText="";
        exp=result.toString();
    }
    else{
        // console.log(btn.value);
        solve.innerText+=btn.value;
        exp+=btn.value;
        printRes(exp);
    }    
   });
});