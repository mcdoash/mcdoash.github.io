/*Anchor scrolling*/
$("a").on("click", function(e){
    if(this.hash !== ""){
        e.preventDefault();
        
        $("html, body").animate({
            scrollTop: $(this.hash).offset().top - $("#top-nav").outerHeight()
        }, 1500);
    }
});


/*Side nav*/
$("#openbtn, #side-nav a").on("click", () => {
    $("#container").toggleClass("open-nav");
    $("#side-nav").toggleClass("open");
    $("#openbtn").toggleClass("change");
});


/*Element fade when in view, top nav section text*/
$(window).on("resize scroll load", function(){
    $(".fade-in-view").each(function(){
        if($(this).isInViewport()){
            $(this).addClass("show");
        }
        else{
            $(this).removeClass("show");
        }
    });
    $("section").each(function(){
        if($(this).isInViewport()){
            $("#current h1").text($(this).attr("link-title"));
        }
    });
});
$.fn.isInViewport = function() {
    var elementTop = $(this).offset().top - $("#top-nav").outerHeight();
    var elementBottom = elementTop + $(this).outerHeight();

    var viewportTop = $(window).scrollTop();
    var viewportBottom = viewportTop + $(window).height();

    if($(this).hasClass("fade-in-view")){
        return elementBottom > viewportTop && elementTop < viewportBottom;
    }
    else {
        return elementTop < (viewportTop + $(window).height()/4) && elementTop < viewportBottom;
    }
};


/*Featured site*/
$(".site").click(function(){
    $(".featured").html($(this).html());
    $(".site.selected").removeClass("selected");
    $(this).addClass("selected");
});
$(".site:first-child").trigger("click");


/*Art modal*/
$(".art").click(function(){
    $("#modal-img").attr("src", $(this).children("img").attr("src"));
    $("#modal-img").attr("alt", $(this).children("img").attr("alt"));
    $("#caption").text($(this).children(".title").text());
    $("#modal").fadeIn(1000);
});
$("#close").click(function(){
    $("#modal").fadeOut(1000);
});
window.onclick = function(event) {
    if(event.target == modal) {
        $("#modal").fadeOut(1000);
    }
}

/*Footer date*/
var year = new Date().getFullYear();
$("#date").html(year); 