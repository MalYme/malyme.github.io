
function ButtonClick(t){
    switch (t){
        case "about_page_buton" :
            console.log("about")
            break
        case "projects_page_button":
            console.log("project")
            break
        case "contact_page_button":
            console.log("contact")
            break
        default :
            console.log("default")



    }
}




const header_button_list = Array.from(document.getElementsByClassName("header_item"))

for (let index = 0; index < header_button_list.length; index++) {
    const element = header_button_list[index];
    element.addEventListener("click",function(){

        ButtonClick(element.id)
    })
    
}