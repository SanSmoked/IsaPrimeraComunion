document.addEventListener("DOMContentLoaded", function(event) {
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isMobile = /iphone|ipad|android|blackberry|windows phone|opera mini|iemobile|mobile/i.test(userAgent);
    if (isMobile) {
        setInterval(updateDate,1000);
    } else {
        var desktopContainer = document.getElementsByClassName('desktop-view')[0];
        var body = document.getElementsByTagName('body')[0];
        body.style.overflow = "hidden";
        desktopContainer.style.visibility = 'visible';
        desktopContainer.style.opacity = '1';
    }

});

let show1 = show2 = show3 = show4 = show5 = show6 = show7 = show8 = show9 = show10 = show11 = show12 = show13 = show14 = true;
document.addEventListener("scroll", (event) => {

    let aux = window.innerHeight*0.75;
    let scrollY = window.scrollY + aux;
    let scrollYBranches = window.scrollY + window.innerHeight;
    var ceremonyContainer = document.getElementById('ceremony-container');
    var receptionContainer = document.getElementById('reception-container');

    var giftContainer = document.getElementById('gift-container');

    var nosotros2 = document.getElementById('nosotros2');
    var nosotros3 = document.getElementById('nosotros3');


    var branch1 = document.getElementsByClassName('first-branch')[0];
    var branch2 = document.getElementsByClassName('second-branch')[0];
    var branch3 = document.getElementsByClassName('third-branch')[0];
    var branch4 = document.getElementsByClassName('fourth-branch')[0];




    if(show1 && scrollY > ceremonyContainer.offsetTop){
        show1 = false;
        ceremonyContainer.classList.add("appear-element");
    }
    if(show2 && scrollY > receptionContainer.offsetTop){
        show2 = false;
        receptionContainer.classList.add("appear-element");
    }

    if(show4 && scrollY > giftContainer.offsetTop){
        show4 = false;
        giftContainer.classList.add("appear-element");
    }


    if(show7 && scrollY > nosotros2.offsetTop){
        show7 = false;
        nosotros2.classList.add('move-element');
    }

    if(show8 && scrollY > nosotros3.offsetTop){
        show8 = false;
        nosotros3.classList.add('move-element');
    }



    if(show11 && scrollYBranches > branch2.offsetTop){
        show11 = false;
        branch2.classList.add('move-branch-left');
    }

    if(show12 && scrollYBranches > branch3.offsetTop){
        show12 = false;
        branch3.classList.add('move-branch-left');
    }

    if(show13 && scrollYBranches > branch1.offsetTop){
        show13 = false;
        branch1.classList.add('move-branch-right');
    }

    if(show14 && scrollYBranches > branch4.offsetTop){
        show14 = false;
        branch4.classList.add('move-branch-right');
    }
});

function updateDate(){
    var countDownDate = new Date("Dec 6, 2025 13:00:0").getTime();
    var now = new Date().getTime();
    var distance = countDownDate - now;
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    document.getElementById("days").innerHTML = days ;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
}
function openGoogleMaps(place) {
    var url = '';
    if (place == 1) {
        // url iglesia
        url = 'https://share.google/Nrj7gHcfGe57shwKr';
    } else {
        //url astorga
        url = 'https://maps.app.goo.gl/quoMdH2dPD1oX8K9A';
    }
    window.location.href = url;
}

function confirmation() {
    const phoneNumber = '573136568109';
    const message = 'Hola,%20quiero%20confirmar%20mi%20asistencia%20a%20la%20boda%20de%20Luisa%20%26%20José.%20Mi%20nombre%20es:';
    var url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.location.href = url;
}

function addEventToCalendar(){
    const title = "Matrimonio Luisa & José";
    const description = "";
    const location = "Parroquia nuestra señora de Chiquinquira, Rionegro";
    const startDateTime = "20241012T113000";
    const endDateTime = "20241012T170000";
    const timezone = "America/Bogota";

    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDateTime}/${endDateTime}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}&sf=true&output=xml&ctz=${timezone}`;

    window.open(url, '_blank');
}
