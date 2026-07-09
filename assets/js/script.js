const bars = document.querySelectorAll(".fill");

bars.forEach(bar => {

    const finalWidth = bar.getAttribute("style").match(/width:\s*([^;]+)/)[1];

    bar.style.width = "0";

    setTimeout(() => {
        bar.style.width = finalWidth;
    }, 100);

});



const reveals = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{

    threshold:0.15

});


reveals.forEach(element=>{

    observer.observe(element);

});