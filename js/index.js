
function ButtonClick(t){
    switch (t){
        case "about_page_buton" :
            console.log("about")
            break
        case "projects_page_button":
            console.log("project")
            break
        default :
            console.log("default")



    }
}




const header_button_list = document.getElementsByClassName("header_item")
for (const item in header_button_list) {

    console.log(item)
    
    
}
