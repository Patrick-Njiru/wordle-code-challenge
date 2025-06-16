import { useEffect, useState } from "react";

export default function App() {
	const [numberOfGuesses, setNumberOfGuesses] = useState(0);
	const [randomWord, setRandomWord] = useState<string | undefined>(undefined);

	useEffect(() => {
		// console.log();
		// fetch("https://api.frontendexpert.io/api/fe/wordle-words")
		// 	.then((res) => res.json)
		// 	.then((data) => {
		// 		const word:string = data[Math.random()*500]
		// 	})
		// 	.catch(console.error)
		// Math.random*10
		// choose one of the words randomly
		// setRandomWord(allWords[i])
	}, []);

	return <div>App</div>;
}
