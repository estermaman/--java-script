let timer = document.getElementById('timer');
let secound = 59;
let points = 0;
let cakeone;

// מוזיקת רקע למשחק שנפעיל לאחר אינטראקציה ראשונה של המשתמש
const bgMusic = document.getElementById('bgMusic');
const clickSound = new Audio('./שמע/Multimedia Internet CD-Rom Flash Pop Up 03.wav');
const correctSound = new Audio('./שמע/Multimedia Internet CD-Rom Flash Animation Cartoon 02.wav');
const wrongSound = new Audio('./שמע/Multimedia Internet CD-Rom Flash Beep High Pitch 05.wav');
const finishSound = new Audio('./שמע/Production Element Title Transition Bell Element 06.wav');

clickSound.volume = 0.35;
correctSound.volume = 0.4;
wrongSound.volume = 0.4;
finishSound.volume = 0.48;

const startGameAudio = () => {
  if (bgMusic) {
    bgMusic.volume = 0.22;
    bgMusic.play().catch(() => {
      // הדפדפן חוסם ניגון אוטומטי, ננסה שוב לאחר אינטראקציה נוספת
    });
  }
};

document.addEventListener('click', startGameAudio, { once: true });

const playSound = (sound) => {
  if (!sound.paused) {
    sound.currentTime = 0;
  }
  sound.play().catch(() => {});
};

const playClickSound = () => playSound(clickSound);
const playCorrectSound = () => playSound(correctSound);
const playWrongSound = () => playSound(wrongSound);
const playFinishSound = () => playSound(finishSound);

//timer of minut




const butonexsist = document.getElementById('exsist');
//for exist
if (butonexsist) {
  butonexsist.addEventListener("click", function () {
    playClickSound();
    points = Number(sessionStorage.getItem('points'));
    if (points === 0) {
      alert("חבל התיאשת מהר מדי");
    } else {
      alert(`כל הכבוד!! יש לך ${points} נקודות`);
    }
  });
}
const matirals = { allmaterials: [] };
//for to out from json

const cakes = { cake: [] };
let allredy = [];
const retrievalcake = function () {
    console.log('ajex2');
    $.ajax({
        url: './data/prodct.json',
        method: 'GET',
        success: (data) => {
            console.log('ajex22');
            cakes.cake = data.cake;
            allredy = data.readyCake;
            chekdatacake();
            console.log('ajex222');
            mix(cakes.cake);
            console.log('ajex2223');
            let imegesone = document.getElementById('cakebig');
            cakeone = cakes.cake[0]
            console.log('imeg');
            imegesone.innerHTML = `<img src="${cakeone}" id="active-cake" alt="0">`
            setTimeout(function () {
                retrieval();
            }, 5000);
            console.log('ajex2224');
        }
    });
}
const retrieval = function () {
    $.ajax({

        url: './data/prodct.json',
        method: 'GET',
        success: (data) => {
            console.log("AJAX Start")
            matirals.allmaterials = data.allmaterials;
            chekdata();
            dispersions(matirals);

        }

    });

}
retrievalcake();



//chek after the json
const chekdata = () => {
    if (!(matirals.allmaterials.length)) {
        setTimeout(() => {
            retrieval();
        }, 1000);
        return;
    }

    const imeg = document.getElementById('imeges');
    if (!imeg.dataset.clickListener) {
        imeg.addEventListener('click', getClick);
        imeg.dataset.clickListener = 'true';
    }

    console.log('ajex');
}
const chekdatacake = () => {
    if (!(cakes.cake.length || allredy.length)) {
        setTimeout(() => {
            retrievalcake();
        }, 1000
        );
    }

    console.log('ajex');

}

const arr = [1, 2, 3, 4, 5];
//dispersion of the matirals in the game
function dispersions(matirals) {
    if (!matirals) {
        console.error("שגיאה: לא נשלח אובייקט לפונקציה!");
        return;
    }

    mix(matirals.allmaterials);
    const imeges = document.getElementById('imeges');
    imeges.innerHTML = '';
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < matirals.allmaterials.length; i++) {
        const keepimg = matirals.allmaterials[i];
        const img = document.createElement('img');
        img.src = keepimg;
        img.alt = `${i}`;
        fragment.appendChild(img);
        console.log('insert', i);
    }

    imeges.appendChild(fragment);
}


//עירבוב מערך בצורה רנדומלית
function mix(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

}

let namberclick=0;
    //פונקציה שמדפיסה

const printimgstep = (locait, namberclick) => {
    const displaystep = document.getElementById('cakebig');
    displaystep.innerHTML = `<img src="${allredy[locait].PreparationSteps[namberclick]}" id="active-cake" alt="imge">`;
}
function getClick(e) {
        const element = e.target
    if (e.target.tagName !== 'IMG') return;
    playClickSound();
    const valueclick = element.getAttribute('src');
    console.log("נלחץ:", valueclick);
    let locait = -1;
    //מציאת מיקום האוביקט של העוגה הנוכחית
    for (let i = 0; i < allredy.length; i++) {
        if (cakeone == allredy[i].imgcake) {
            locait = i;
            break;
        }
    }
    console.log(locait);
    if (locait == -1) {
        console.log('erorr');
     
        return;
    }//במקרה והלחיצה תואמת
    if (allredy[locait].materials[namberclick] == valueclick) {
        //הדפסת תמונת השלב
       printimgstep(locait,namberclick)
         namberclick++;
       
        // בקרה לסאונד לחיצה נכונה
        playCorrectSound();

        // בדיקה האם סיימנו את ההכנה
        chekfinish(locait,namberclick);
    } else {
        // סאונד טעות לפני מעבר למסך סיום
        playWrongSound();
        setTimeout(() => {
          fadeAndNavigate('./game_over.html');
        }, 200);
    }



}



const chekfinish = (locait, namberclick) => {
    if (namberclick == allredy[locait].materials.length) {
        const displaystep = document.getElementById('cakebig')
        displaystep.innerHTML = ` <img src="${cakeone}" alt="">`
   points=Number(sessionStorage.getItem('points')) 
       points++
       sessionStorage.setItem('points',points)
        namberclick=0;

                playFinishSound();
                setTimeout(() => {
                    // Redirect to success page after finishing a cake
                    sessionStorage.setItem('lastWinPoints', points);
                    fadeAndNavigate('./success.html');
                }, 300);
        return;
    }
      else return ;
}
const fadeAndNavigate = (url) => {
  document.body.classList.add('fade-out');
  setTimeout(() => {
    window.location.href = url;
  }, 320);
};

const cloketimer = setInterval(() => {
    if (secound < 10) {
        timer.style.color = ('red');

    }
    timer.innerText = `00:${secound}`;
    secound--;
    if (secound < 0) {
        clearInterval(cloketimer);
      fadeAndNavigate('./game_over.html');
    }

}, 1000);




