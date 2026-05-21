let entered = "";

const correctPassword = "2205";

/* password */
function press(num){

    if(entered.length < 4){

        entered += num;

        updateDots();
    }
}

function updateDots(){

    let dots = document.querySelectorAll("#dots span");

    dots.forEach((dot,i)=>{

        if(i < entered.length){

            dot.innerText = entered[i];

            dot.style.background = "white";
            dot.style.color = "#ff4e50";

        }else{

            dot.innerText = "";

            dot.style.background = "rgba(255,255,255,0.2)";
        }
    });
}

function clearPass(){

    entered = "";

    updateDots();
}

function checkPass(){

    if(entered === correctPassword){

        startIntro();

    }else{

        shakeLock();

        clearPass();
    }
}

function shakeLock(){

    const box = document.querySelector(".lock-container");

    box.style.animation = "shake 0.3s";

    setTimeout(()=>{
        box.style.animation = "";
    },300);
}

/* screens */
function switchScreen(hide,show){

    document.getElementById(hide).classList.remove("active");

    document.getElementById(show).classList.add("active");
}

function startStory(){

    switchScreen("start","questionScreen");
}

function chooseYes(){

    switchScreen("questionScreen","giftScreen");
}

function chooseNo(){

    switchScreen("questionScreen","noScreen");

    setTimeout(()=>{
        switchScreen("noScreen","questionScreen");
    },2000);
}

/* stop music */
function stopAllMusic(){

    let music1=document.getElementById("giftMusic1");
    let music2=document.getElementById("giftMusic2");
    let music3=document.getElementById("giftMusic3");

    music1.pause();
    music2.pause();
    music3.pause();

    music1.currentTime=0;
    music2.currentTime=0;
    music3.currentTime=0;
}

/* open gift */
function openGift(num){
    document.getElementById("bgMusic").pause();
    stopAllMusic();

    switchScreen("giftScreen","gift"+num+"Screen");

    if(num == 2){

        document.getElementById("giftMusic2").play();
    }

    if(num == 3){

        document.getElementById("giftMusic3").play();

        typeMessage();
    }
}

/* back */
function backToGifts(){

    stopAllMusic();
    document.getElementById("bgMusic").play();
    // hide current
    document.getElementById("gift1Screen")
    .classList.remove("active");

    // show gift screen
    document.getElementById("giftScreen")
    .classList.add("active");

    // reset gift screen
    document.getElementById("mainGift").style.display = "block";

    document.getElementById("mainGift")
    .classList.remove("gift-open");

    document.getElementById("giftContent")
    .classList.add("hidden");

    document.getElementById("cake")
    .classList.add("hidden");

    document.getElementById("sparkles")
    .classList.add("hidden");
}


function backToGifts2(){

    stopAllMusic();
    document.getElementById("bgMusic").play();

    document.getElementById("gift2Screen")
    .classList.remove("active");

    document.getElementById("giftScreen")
    .classList.add("active");
}


function backToGifts3(){

    stopAllMusic();
    document.getElementById("bgMusic").play();

    document.getElementById("gift3Screen")
    .classList.remove("active");

    document.getElementById("giftScreen")
    .classList.add("active");
}

/* gift 1 */
function openGiftBox(){

    let gift = document.getElementById("mainGift");

    gift.classList.add("gift-open");

    setTimeout(()=>{

        gift.style.display="none";

        document.getElementById("giftContent")
        .classList.remove("hidden");

        document.getElementById("giftMusic1").play();

        typeBirthday();

        startConfetti();

        setTimeout(()=>{

            document.getElementById("cake")
            .classList.remove("hidden");

        },2000);

        setTimeout(()=>{

            document.getElementById("sparkles")
            .classList.remove("hidden");

        },3000);

    },800);
}


function typeBirthday(){

    typeText(
        "bdayText",
        "🎉 Happy Birthday 🎂",
        60
    );

    setTimeout(()=>{

        typeText(
            "bdaySub",
            "Wishing you happiness, success and smiles 💖",
            40
        );

    },2000);
}

/* typing */
function typeText(id,text,speed){

    let i = 0;

    let el = document.getElementById(id);

    el.innerHTML = "";

    function typing(){

        if(i < text.length){

            el.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing,speed);
        }
    }

    typing();
}

/* gift 3 msg */
function typeMessage(){

    let text = `Happy Birthday to my little superhero 🎂❤️

You are not just my younger brother, you are my happiness, my best gaming partner, and the one who fills every moment with laughter. From playing together, fighting for silly things, sharing chocolates, making noise at home, to creating countless memories every moment with you is special for me.

Seeing you smile always makes me happy, and watching you grow up makes me emotional too. No matter how big you become, for me you will always be my small naughty kid whom I love the most.

I promise your chachu will always stand beside you in your happiness, your dreams, and every difficult moment of life. May your life always be full of smiles, success, good health, and endless happiness.

Keep shining, keep smiling, and never stop being the amazing child you are.

Happy Birthday once again, my little brother 🎉❤️
Love you forever,
Your Chachu 🤍`;

    typeText("loveMsg",text,20);
}

/* confetti */
function startConfetti(){

    const canvas=document.getElementById("confettiCanvas");

    const ctx=canvas.getContext("2d");

    canvas.width=innerWidth;
    canvas.height=innerHeight;

    let confetti=[];

    for(let i=0;i<100;i++){

        confetti.push({

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height
        });
    }

    function draw(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        confetti.forEach(c=>{

            ctx.fillStyle="white";

            ctx.fillRect(c.x,c.y,5,5);

            c.y+=2;

            if(c.y>canvas.height){
                c.y=0;
            }
        });

        requestAnimationFrame(draw);
    }

    draw();
}

/* floating hearts */
setInterval(()=>{

    const heart=document.createElement("span");

    heart.innerText="💖";

    heart.style.left=Math.random()*100+"vw";

    document.querySelector(".floating-hearts")
    .appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);

},500);
/* START TERMINAL ANIMATION */

function startIntro(){

    // show start screen
    switchScreen("lockScreen","start");

    // play background music
    document.getElementById("bgMusic").play();

    // clear old text
    document.getElementById("line1").innerHTML="";
    document.getElementById("line2").innerHTML="";
    document.getElementById("line3").innerHTML="";

    // typing animation
    typeTerminal(
        "line1",
        "Initializing Birthday Surprise...",
        40,
        () => {

            typeTerminal(
                "line2",
                "Loading Memories...",
                40,
                () => {

                    typeTerminal(
                        "line3",
                        "Preparing Celebration...",
                        40,
                        () => {

                            // show final intro
                            setTimeout(()=>{

                                document
                                .getElementById("terminalBox")
                                .style.display="none";

                                document
                                .getElementById("introContent")
                                .classList.remove("hidden");

                            },1000);

                        }
                    );

                }
            );

        }
    );
}

/* terminal typing */
function typeTerminal(id,text,speed,callback){

    let i=0;

    let el=document.getElementById(id);

    function typing(){

        if(i<text.length){

            el.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing,speed);

        }else{

            if(callback) callback();
        }
    }

    typing();
}
