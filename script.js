let firstTitle = document.getElementsByClassName('title')[0]
let secondTitle = document.getElementsByClassName('secondTitle')[0]
let paragraph = document.getElementsByClassName('paragraph')[0]


console.log(firstTitle , "h1 selected")
console.log(secondTitle , "h2 selected ")

firstTitle.textContent = "Seance9  - we just modified the content of the title"

firstTitle.style.backgroundColor = 'lightBlue'
firstTitle.style.border = 'solid black 3px'
firstTitle.style.padding = '6px'


paragraph.style.fontSize = '28px'
paragraph.style.fontFamily = 'sans-serif'



let image = document.createElement('img')
image.src = 'avatar.webp'
image.alt = 'A placeholder image'

image.style.width = '200px'


// we inject the new Element in the body 
// document.body.appendChild(image)


// if we wanna inject the new Element in a specefic placement we can use : .insertBefore(new,beforeWho)


document.body.insertBefore(image,paragraph)




function createAndDisplayPara(text){

    let newParagraph = document.createElement('p')
    newParagraph.textContent = text

    newParagraph.style.fontSize = '28px'
    newParagraph.style.fontFamily = 'sans-serif'

    document.body.insertBefore(newParagraph,secondTitle)
}






// Arrow Functions - ecriture jdida pour definir des fonction ( 2016 ) - ECMAScript 2016

let multiplier = (number1,number2) => {

    let result = number1*number2
    return result
}

function multiplier2(number1,number2){

    let result = number1*number2
    return result
}


console.log(multiplier(206,1009))
console.log(multiplier2(206,1009))

let addition = (a,b) => {
    return a+b
}




console.log(addition(20,1888))


// document.body.replaceChild(paragraph,image)



console.log(image.getAttribute('src'))
console.log(image.getAttribute('alt'))


image.setAttribute('alt',"This is a new value of attribute")


console.log("is the image has a src attribute ?")
console.log(image.hasAttribute('src'))



let lastParagraphCreated = document.getElementsByClassName('item')[0]


console.log(lastParagraphCreated)



// we will create a div container that has 4 divs ( item )
// we will apply the flex box


let container = document.createElement('div')



for(let i=1;i<=7;i++) {
    let item = document.createElement('div')
    item.textContent = 'Item '+i
    item.classList.add('item')
    container.appendChild(item)
}



container.classList.add('container')
document.body.appendChild(container)



let btn = document.getElementById('btn')
let paragraphInput = document.getElementById('paragraphInput')

console.log(btn)


btn.addEventListener('click', function(){

   let textEntered = paragraphInput.value

   createAndDisplayPara(textEntered)

   paragraphInput.value = ""

   paragraphInput.disabled = true
   btn.disabled = true
   

})



let formulaire = document.getElementById('formulaire')
let email = document.getElementById('email')
let password = document.getElementById('password')
let submitBtn = document.getElementById('submitBtn')



formulaire.addEventListener('submit', (event) => {

    event.preventDefault()

    let userEmail = email.value
    let userPassword = password.value

    // console.log("the email is : ",userEmail, " the password is : ",userPassword)

    firstTitle.textContent = "Bonjour user your email is "+userEmail

    email.value = ""
    password.value = ""

})