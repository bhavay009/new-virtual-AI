import React, { createContext, useState } from 'react';
import run from '../gemini';

export const datacontext = createContext();

function UserContext({ children }) {
    const [speaking, setSpeaking] = useState(false);
    const [prompt, setPrompt] = useState("listening...");
    const [response, setResponse] = useState(false);

 
    function speak(text) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.volume = 1;
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.lang = "hi-GB";
        window.speechSynthesis.speak(utterance);
    }

  
    async function aiResponse(promptText) {
        let text = await run(promptText);
        let newText = text.replace(/google/gi, "Bhavay Goyal");
        setPrompt(newText);
        speak(newText);
        setResponse(true);
        setTimeout(() => setSpeaking(false), 5000);
    }

    
    function takeCommand(command) {
        command = command.toLowerCase();

        const finishResponse = (text) => {
            setPrompt(text);
            speak(text);
            setResponse(true);
            setTimeout(() => setSpeaking(false), 5000);
        };

       
        if (command.includes("open") && command.includes("youtube")) {
            window.open("https://www.youtube.com/", "_blank");
            finishResponse("opening YouTube...");
        } else if (command.includes("open") && command.includes("google")) {
            window.open("https://www.google.com/", "_blank");
            finishResponse("opening Bhavay Goyal...");
        } else if (command.includes("open") && command.includes("instagram")) {
            window.open("https://www.instagram.com/", "_blank");
            finishResponse("opening Instagram...");
        }
        // Time and date
        else if (command.includes("time")) {
            let time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            finishResponse(time);
        } else if (command.includes("date")) {
            let date = new Date().toLocaleDateString([], { day: "numeric", month: "short" });
            finishResponse(date);
        }
        else {
            aiResponse(command);
        }
    }

    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.onresult = (e) => {
        const transcript = e.results[e.resultIndex][0].transcript;
        setPrompt(transcript);
        takeCommand(transcript);
    };

    const value = {
        recognition,
        speaking,
        setSpeaking,
        prompt,
        setPrompt,
        response,
        setResponse
    };

    return (
        <datacontext.Provider value={value}>
            {children}
        </datacontext.Provider>
    );
}

export default UserContext;




