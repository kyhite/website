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

        
}


function loadEvent(){

    let theme = localStorage.getItem("data-theme");

    if(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        // document.body.setAttribute("data-theme", theme);
        // document.body.classList = [theme];
        // themeoption-{{item.value}}
        // let option = document.getElementById("themeoption={{item.value}})
        let selector = document.getElementById("theme-selector");
        if(selector) {
            for(let o= 0 ; o < selector.options.length; o++) {
            if (selector.options[o].value == theme) {

                selector.selectedIndex = o;
                break;
            }
        }

        }
        
        // console.log("options length == ", document.getElementById("theme-selector").options.length);

    } else {
        try {
            let selector = document.getElementById("theme-selector");
        // console.log("selector.value == ", selector.value) ;
        changeTheme(selector.value);
            
        } catch (error) {
            console.info("scripts.js:51 - selector is not initialized yet");
            
        }
        
    }

}



document.addEventListener("load", () => {
    console.log("DOMContentLoaded!");
    loadEvent();

    //   document.querySelector("#theme-style").href = theme;
}, true);