// function check(){
//   let x = $("textarea").val();
//   let y = 160 - x.length;

//   if(y <=0){
//     $("button").prop("disabled",true);
//   }

// }
//I made char lim first and then didnt see the need for both so i made it into one `\_(._.)_/





function char_lim(){
  let x = $("textarea").val();
  let y = 160 - x.length;

  $("#char-count").text(y + " char remaining")

  if(y <=0){
    $("#char-count").text("Max Char Reached")
    $("#tweet-btn").prop("disabled",true);
  }
  else{
    $("#tweet-btn").prop("disabled",false);
  }
}

$("textarea").on("input",function(){
    char_lim();
});

// $("button").click(function(){
//     alert("Testing jquery");
// }); 