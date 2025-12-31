// --------- dom part --------

// --------- player 1 -----------
let player1  = document.querySelector('.player1')
let player1Error  = document.querySelector('.player1Error')
let player1Input  = document.querySelector('.player1Input')
let player1Button  = document.querySelector('.player1Button')

// ---------- player 2 -------------
let player2  = document.querySelector('.player2')
let player2Error  = document.querySelector('.player2Error')
let player2Input  = document.querySelector('.player2Input')
let player2Button  = document.querySelector('.player2Button')
let count = document.querySelector('.count')
let restart = document.querySelector('.restart')
let i = 5
count.innerHTML = i
// ---------- winner 1 -------------
let winner1  = document.querySelector('.winner1')

// ---------- winner 2 -------------
let winner2  = document.querySelector('.winner2')

// -------- player 1 button ----------

player1Button.addEventListener('click',()=>{
    if(player1Input.value == ''){
        player1Error.innerHTML = 'input cant be empty'
    }else{
        if(player1Input.value > 10 || player1Input.value < 0){
            player1Error.innerHTML = 'Number must be between 0-10'
        }else{
            player1Error.innerHTML = ''
            player1.style = 'display:none'
            player2.style = 'display:block'
        }
    }
})

// ------------ player 2  button --------------

player2Button.addEventListener('click',()=>{
    if(player2Input.value == ''){
        player2Error.innerHTML = 'input cant be empty'
    }else{
        if(player2Input.value > 10 || player2Input.value < 0){
            player2Error.innerHTML = 'Number must be between 0-10'
        }else{
            if(player1Input.value == player2Input.value){
                player2.style = 'display:none'
                winner2.style = 'display:block'
                restart.style = 'display:block'
            }else{
                player2Error.innerHTML = ''
                i--
                count.innerHTML = i
                if(i == 0){
                player2.style = 'display:none'
                winner1.style = 'display:block'
                restart.style = 'display:block'
                }
            }
        }
    }
})

restart.addEventListener('click',()=>{
    window.location.reload()
})