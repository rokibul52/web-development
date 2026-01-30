let Mode= document.querySelector("#Mode");
let currMode="light";
let body=document.querySelector("body");
Mode.addEventListener("click",()=>
{
    if(currMode==="light")
    {
        currMode="dark";
        body.classList.remove("light");
        body.classList.add("dark");
    }
    else
    {
        currMode="light";
        body.classList.remove("dark");
        body.classList.add("light");
    }
});
