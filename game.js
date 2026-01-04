var randomkeys=[];
var colours=["blue","green","red","yellow"];
var keypressed=[];
var started=false;
var level=0;
var score=0;
var performance;

function blink(){
    if(!started){
        $("#level-title").fadeOut(500).fadeIn(500,blink);
    }
}
blink();

$(document).keypress(function(){
    if(!started){
        startgame();
        $(".score-class").remove();
        $(".performance").remove();
    }
});

function startgame(){
    if(!started){
        $("#level-title").text("level "+level);
        sequence();
        started=true;
    }
}

function sequence(){
    keypressed=[];
    level++;
    $("#level-title").text("level "+level);
    var randomNumber=Math.floor(Math.random()*4);
    var randomColour=colours[randomNumber];
    randomkeys.push(randomColour);
    $("#"+randomColour).fadeOut(100).fadeIn(100);
    playsound(randomColour);
}

$(".btn").click(function(){
    var button=$(this).attr("id");
    keypressed.push(button);
    pressed("#"+button);
    checkanswer(keypressed.length-1);
    playsound(button);
});

function pressed(name){
    $(name).addClass("pressed");
    setTimeout(function(){
        $(name).removeClass("pressed");
    },100);
}

function playsound(randomColour){
    var audio=new Audio("sounds/"+randomColour+".mp3");
    audio.play();
}

function checkanswer(key){
    if(keypressed[key]===randomkeys[key]){
        score++;
        if(keypressed.length===randomkeys.length){
            setTimeout(function(){
                sequence();
            },1000);
        }
    }
    else{
        playsound("wrong");
        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");
        },100);
        $("#level-title").text("Game over! press any button to Restart");
        startOver();
    }
}

function startOver(){
    if(score==0){
        performance="poor!";
    }
    else if(score<10){
        performance="not bad!"
    }
    else if(score<20){
        performance="good!";
    }
    else if(score<30){
        performance="impressive!";
    }
    else if(score<40){
        performance="Excellent!";
    }
    else{
        performance="Einstein brain!";
    }
    $("#level-title").after(`<h2 class="score-class">Your Score = ${score}</h2>`);
    $(".score-class").after(`<h2 class="performance">${performance}</h2>`)
    score=0;
    level=0;
    randomkeys=[];
    started=false;
    performance=null;
    blink();
}