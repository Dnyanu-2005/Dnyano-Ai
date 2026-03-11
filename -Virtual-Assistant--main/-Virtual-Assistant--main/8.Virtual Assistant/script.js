const btn = document.querySelector("#btn")
const voice = document.querySelector("#voice")
const responseBox = document.querySelector("#response")

function speak(text){

const speech = new SpeechSynthesisUtterance(text)

speech.lang="en-US"
speech.rate=1
speech.pitch=1

responseBox.innerText = text

window.speechSynthesis.speak(speech)

}

function wishUser(){

let hour = new Date().getHours()

if(hour<12){
speak("Good Morning. I am Dnyano. How can I assist you?")
}

else if(hour<18){
speak("Good Afternoon. What can I do for you?")
}

else{
speak("Good Evening. How may I help you today?")
}

}

window.addEventListener("load",wishUser)

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

if(!SpeechRecognition){
alert("Speech Recognition not supported in this browser")
}

const recognition = new SpeechRecognition()

recognition.onstart = () => {

voice.style.display="block"

responseBox.innerText="Listening..."

}

recognition.onend = () => {

voice.style.display="none"

}

recognition.onresult = (event) => {

let transcript = event.results[0][0].transcript.toLowerCase()

responseBox.innerText = transcript

handleCommand(transcript)

}

btn.addEventListener("click",()=>{

recognition.start()

})

function handleCommand(message){

if(message.includes("hello") || message.includes("hey")){

speak("Hello. How can I help you")

}

else if(message.includes("who are you")){

speak("I am Dnyano, a virtual assistant created by Dnyanesh Pandurang Sontakke")

}

else if(message.includes("open youtube")){

speak("Opening YouTube")

window.open("https://youtube.com","_blank")

}

else if(message.includes("open google")){

speak("Opening Google")

window.open("https://google.com","_blank")

}

else if(message.includes("open instagram")){

speak("Opening Instagram")

window.open("https://instagram.com","_blank")

}

else if(message.includes("open facebook")){

speak("Opening Facebook")

window.open("https://facebook.com","_blank")

}

else if(message.includes("time")){

let time = new Date().toLocaleTimeString()

speak("The current time is " + time)

}

else if(message.includes("date")){

let date = new Date().toDateString()

speak("Today's date is " + date)

}

else if(message.includes("weather")){

speak("Opening weather information")

window.open("https://www.google.com/search?q=weather","_blank")

}

else if(message.includes("news")){

speak("Opening latest news")

window.open("https://news.google.com","_blank")

}

else if(message.includes("calculator")){

speak("Opening calculator")

window.open("https://www.google.com/search?q=calculator","_blank")

}

else if(message.includes("search")){

let searchQuery = message.replace("search","")

speak("Searching for " + searchQuery)

window.open(`https://www.google.com/search?q=${searchQuery}`,"_blank")

}

else{

speak("I found some information for you on Google")

window.open(`https://www.google.com/search?q=${message}`,"_blank")

}

}