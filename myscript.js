var button = document.getElementById('myButton');
var modal = document.getElementById('myModal');
var close = document.getElementById('myClose');
var content = document.getElementById('myContent');
var menuTrigger = document.getElementById('menuTrigger');
var headerMenu = document.getElementById('headerMenu');
var secretTrigger = document.getElementById('secretTrigger');
var gooseModal = document.getElementById('gooseModal');


menuTrigger.onclick = function() {
    $("#headerMenu").slideToggle(500);
}

$("#headerMenu a").click(function() {
    if (headerMenu.style.display === "block") {
        $("#headerMenu").slideUp(500);
    }
});

function opacity1() {
    content.style.opacity = "1";
}

button.onclick = function() {
    modal.style.display = "block";
    // Сброс анимации перед повторным показом
    content.style.animation = "none";
    content.offsetHeight; // reflow
    content.style.animation = "";
    setTimeout(opacity1, 100);
}

function none() {
    modal.style.display = "none";
}

close.onclick = function() {
    content.style.opacity = "0";
    setTimeout(none, 1000);
}


secretTrigger.onclick = function() {
    gooseModal.classList.add('active');
}

// Закрытие по клику в любом месте окна
gooseModal.onclick = function() {
    gooseModal.classList.remove('active');
}
