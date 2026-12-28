
function clickingProjectTitle(title_id){
    switch (title_id) {
        
        case "mfg_title":
            window.open("https://malyme.itch.io/this-is-just-toooo-much","_blank")
            break        
        case "snake_title":
            window.open("https://github.com/MalYme/Snake-Project","_blank")
            break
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