window.addEventListener ("scroll", function(){
    let header = document.querySelector('.produto-nave')
    header.classList.toggle('rolagem', window.scrollY >0)
})

window.addEventListener ("scroll", function(){
    let header = document.querySelector('.header-produtos')
    header.classList.toggle('rola', window.scrollY >0)
})

let count = 1
document.getElementById("radio1").checked= true

setInterval( function(){
    nextImage()
}, 7000)

function nextImage(){
    count++
    if(count > 4){
        count = 1
    }

    document.getElementById("radio"+count).checked =true
}