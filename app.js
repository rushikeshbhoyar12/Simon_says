let gameSeq=[];
let userSeq=[];
let body=document.querySelector('body');
let colors=["yellow","blue","green","purple"];
 let started=false;
 let level=0;
     let h2=document.querySelector('h2')

     document.addEventListener('keypress',function(){
    if(started==false)
    {
        console.log("game is started")
        started=true;
        levelUp();
      

    }})


    function btnFlash(btn){
        btn.classList.add("flash");
        setTimeout(() => { btn.classList.remove('flash')
        }, 250);

    }

     function userFlash(btn){
        btn.classList.add("userflash");
        setTimeout(() => { btn.classList.remove('userflash')
        }, 250);

    }
function levelUp(){
        userSeq=[];
        level++;
        h2.innerText=`level ${level}`;
        let ranint=Math.floor(Math.random()*3);
        let rndcolor=colors[ranint];
        let btn=document.querySelector(`.${rndcolor}`)
        btnFlash(btn); 
        gameSeq.push(rndcolor);

    } 
    
    function checkans(ind){ 
       

        if (userSeq[ind]===gameSeq[ind]) {
            if(userSeq.length==gameSeq.length){
           setTimeout(levelUp, 1000);
            }
            
        }
        else {
            h2.innerHTML=`Game over! Your score was <b> ${level}</b> <br>press any key to start`;
            body.classList.add("red");
        setTimeout(() => { body.classList.remove("red")
        }, 250);
       score();
        reset();
        setTimeout(levelUp,2000)
        }
    
       
        
     }

     let h4=document.createElement('h1')
    document.querySelector('.highscore').append(h4)
    function score(){
         let prevscore=0;
        let highscore=level;
        if(prevscore<highscore){
            prevscore=highscore;
        }
        else if(prevscore>highscore){
            highscore=prevscore;
        }
       
        h4.innerHTML=`Previous highscore was:- ${prevscore}<br>Highest score is:${highscore}`
       
    }
        
        
    
    function btnPress(){ 
    
        let btn1=this;
       userFlash(btn1);
       let usercolor=btn1.getAttribute('id');
        userSeq.push(usercolor);

        checkans(userSeq.length-1);
        
    }
     let allbtns=document.querySelectorAll(".btn");
     for(onebtn of allbtns){
        
        onebtn.addEventListener('click',btnPress)}
     
    

    function reset(){
        gameSeq=[];
        userSeq=[];
        started=false;
        level=0;

    }

