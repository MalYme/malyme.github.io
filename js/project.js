

const project_image_number = {
    "img_alanturing" : 5,
    "img_malyme" : 3,
    "img_mfg" :8,
    "img_snake" :3,
}

var show_image_current = 0
var show_image_current_project = ""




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
            break     
        default :
            console.log("no case for clickingProjectTitle()")




    }
}

function clickingProjectImage(image_id){
    show_photo(image_id)
}

function show_photo(image_id){
    const modal = document.getElementById("show_photo")
    modal.style.display="flex"
    add_event_to_arrow()

    const quit_button = document.getElementById("modal_quit_button")
    quit_button.addEventListener("click",function quit_modal(){
        del_event_to_arrow()

        quit_button.removeEventListener("click",quit_modal)

        modal.style.display="none"
        
    })

    show_image_current = 1
    show_image_current_project = image_id
    modal_load_photo(image_id,show_image_current)



}


function modal_load_photo(project_id,current_image){
    const zone_photo = document.getElementById("photo_zone")
    zone_photo.style.backgroundImage = "url(/assets/image/rotating_image/"+String(project_id)+"/"+String(current_image)+".png"

}


function clickingArrow(arrow_dir){
    arrow_dir=arrow_dir.target.id
    switch (arrow_dir){
        case "left_arrow":
            show_image_current--
            
            break
        case "right_arrow" :
            show_image_current++
            break
    }

    const max_image=project_image_number[show_image_current_project]
    if (show_image_current>max_image) {
        show_image_current=1
    }
    if (show_image_current<1) {
        show_image_current=max_image
    }

    modal_load_photo(show_image_current_project,show_image_current)
    

    
    console.log(show_image_current)

}

function add_event_to_arrow(){


    const arrow_list = Array.from(document.getElementsByClassName("arrow"))

    for (let index = 0; index < arrow_list.length; index++) {
        const element = arrow_list[index];
        element.addEventListener("click",clickingArrow)
        
    }

}


function del_event_to_arrow(){

    console.log("test")
    const arrow_list = Array.from(document.getElementsByClassName("arrow"))

    for (let index = 0; index < arrow_list.length; index++) {
        const element = arrow_list[index];
        console.log("venve")
        element.removeEventListener("click",clickingArrow)
        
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
    element.addEventListener("click", function(){

        clickingProjectImage(element.id)
    })
    
}



