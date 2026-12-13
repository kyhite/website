---
---
 
 function changeTheme(val) {
        // document.body
        // alert("")

        //  document.body.setAttribute("data-theme", . val);
         document.body.setAttribute("data-theme", val);
        // document.body.getAttribute('data-theme')
        localStorage.setItem("data-theme", val);


   let theme = localStorage.getItem("data-theme")
   console.log('theme == ', theme);

        
}
// var theme = localStorage.getItem("data-theme");

// document.body.setAttribute("data-theme", theme);


function loadEvent(){
    console.log("loadEvent!");
    let theme = localStorage.getItem("data-theme");
    console.log("theme == ", theme);
    if(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        // document.body.setAttribute("data-theme", theme);
        // document.body.classList = [theme];
        // themeoption-{{item.value}}
        // let option = document.getElementById("themeoption={{item.value}})
        let selector = document.getElementById("theme-selector");
        for(let o= 0 ; o < selector.options.length; o++) {
            if (selector.options[o].value == theme) {

                selector.selectedIndex = o;
                break;
            }
        }
        // console.log("options length == ", document.getElementById("theme-selector").options.length);

    } else {
        let selector = document.getElementById("theme-selector");
        console.log("selector.value == ", selector.value) ;
        changeTheme(selector.value);
    }

}



document.addEventListener("load", () => {
    console.log("DOMContentLoaded!");
    loadEvent();

    //   document.querySelector("#theme-style").href = theme;
}, true);