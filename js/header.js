
function ButtonClick(t){
    switch (t){
        case "about_page_buton" :
            window.open("/index.html",'_self');
            break
        case "projects_page_button":
            window.open("/html/project.html",'_self');
            break
        case "contact_page_button":
            window.open("/html/contact.html",'_self');
            break
        case "github_page_button":
            window.open("https://github.com/MalYme",'_blank');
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