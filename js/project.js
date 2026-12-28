
function clickingProjectTitle(title_id){
    switch (title_id) {
        
        case "mfg_title":
            window.open("https://malyme.itch.io/this-is-just-toooo-much","_blank")
            break        
        case "snake_title":
            window.open("https://github.com/MalYme/Snake-Project","_blank")
            break
        case "AlanTuring_title":
            window.open("https://malyme.github.io/AlanTuringLife/")
        case "MalYmeLife_title":
            alert("You're already on the site")        
        default :
            console.log("no case for clickingProjectTitle()")




    }
}




const project_title_list = Array.from(document.getElementsByClassName("project_title"))

for (let index = 0; index < project_title_list.length; index++) {
    const element = project_title_list[index];
    element.addEventListener("click",function(){

        clickingProjectTitle(element.id)
    })
    
}



const project_image_list = Array.from(document.getElementsByClassName("project_image"))

for (let i = 0; i < project_image_list.length; i++) {
    const element = project_image_list[i];
    element.style.backgroundImage = "url(/assets/image/projecy_bg/"+String(element.innerHTML)
    element.innerHTML = ""
    
}