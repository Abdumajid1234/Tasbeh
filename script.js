
document.querySelector('.plus').addEventListener('click', function(){
    let display = document.querySelector('.input')
    console.log(parseInt(display.value))
    display.value = parseInt(display.value) + 1;
});


document.querySelector('.reset').addEventListener('click', function(){
    document.querySelector('.input').value = 0;
})