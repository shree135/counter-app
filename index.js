let countEl=document.getElementById("count-el")
let count=0
let total=0
function increment(){
    count+=1
    countEl.innerText=count
}

let saveit=document.getElementById("save-el")
let suml=document.getElementById("entries-sum")
function save(){
    let ent=count+" - "
    saveit.innerText+=ent

    total+=count
    suml.innerText="Sum of entries: " + total

    count=0
    countEl.textContent=count
}




