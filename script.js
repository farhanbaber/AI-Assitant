let btn = document.getElementById("btn")
let input = document.getElementById("input")

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let listen = new SpeechRecognition();


listen.onstart = () => {
input.innerText = "Listening....";
}

listen.onresult = (event) => {
    let result= event.results[0][0].transcript.toLowerCase();
    input.textContent = "You Said..." + result;
    speak(engine(result))
}

btn.addEventListener("click" , () => {
    listen.start()
})
function speak(message) {
    let utterance = new SpeechSynthesisUtterance(message)
    utterance.lang = "en-US"
    window.speechSynthesis.speak(utterance)
    
}

function engine(command) {
    if (command.includes( "my name is")) {
        let name = command.replace("my name is" , "").trim()
        return "Nice to meet you !" + name + "HOW CAN I HELP YOU"
        
    }
    if (command.includes("time")) {
        return "The current Time is" + new Date().toLocaleString();
    }
    // return "Soory"
    if (command.includes("date")) {
        return "today date is" + new Date().toDateString()   
    }
    if (command.includes("open gemini")) {
        window.open("https://gemini.google.com/app")
        return "openinig Goolge for you"
        
    }
    if (command.includes("youtube")) {
        window.open("https://www.youtube.com/")
        return("opening the youtube")
    }
    if (command.includes("instagram")) {
        window.open("https://www.instagram.com/")
        return("opening the instagram")
        
    }
    if (command.includes("portfolio")) {
        window.open("https://farhaanbaber.vercel.app/")
        return "opening your portfolio" 
    }

    if (command.includes("github")) {
        window.open("https://github.com/farhanbaber")
        return "opening the github"
    }
    if (command.includes("e-commerce website")) {
        window.open("https://modenwood.vercel.app/")
        return "opening the e-commerce website"
    }
    if (command.includes("open hadaf college website")) {
        window.open("https://hadaf.edu.pk/facilities-at-the-disposal-of-students/")
        return "opening the hadaf college website"
    }
    if (command.includes("open ai website")) {
        window.open("https://grok.ai/")
        return "opening grok ai "
    }

}

