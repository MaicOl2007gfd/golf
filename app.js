const scottie = document.getElementById('scottie-scheffler')
const rory = document.getElementById('rory-mcilroy')
const xander = document.getElementById('xander-schauffele')
const tommy = document.getElementById('tommy-fleetwood')

const body = document.querySelector('body')

scottie.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/scottie-scheffler.jpg')";
}
)

rory.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/rory-mcilroy.jpg')";
}
)

xander.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/xander-schauffele.jpg')";
}
)
tommy.addEventListener('click',function(){
    body.style.backgroundImage="url('imagenes/tommy-fleetwood.jpg')";
}
)

