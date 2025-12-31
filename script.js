

setInterval(() => {
    let last= document.body.lastElementChild
}, 500);
const additem = async (item) => {
    await randomDelay();
    let div = document.createElement("div");
    div.innerHTML = item;
    document.append(div)
}
const randomDelay = () => {
    return new Promise((resolve, reject) => {
        timeout = 1 + 6 * Math.random();
        setTimeout(() => {
            resolve()
        }, timeout * 1000);
    })
}
 async function main(){
    let last = document.lastElementChild
    
    
    
    let text = ["Initalizing Hacking...",
        "Reading your files ...",
        "Passward files detected",
        "Sending all passwords and personal files to server...",
        "Clerning up..."]
        for(const item of text ){
          await  additem(item)
            
        }
    } 
    main()
        
 //  just practice