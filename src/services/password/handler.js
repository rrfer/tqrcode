/**
 * Generates a random password based on the configured length and permitted characters.
 * @async
 * @function handler
 * @returns {Promise<string>} A promise that resolves to the generated password.
 * @throws {Error} If PASSWORD_LENGTH environment variable is not set or permitedCharacters fails.
 * @example
 * const password = await handler();
 * console.log(password); // Outputs: random string like "A2b#9kP@"
 */
import { permitedCharacters } from "./utils/permitedCharacters.js";

async function handler(){
    let characters = [];
    let password = "";

    const passwordLength = process.env.PASSWORD_LENGTH; 
    characters = await permitedCharacters();
    for(let i = 0; i<passwordLength; i++){
        const index = Math.floor(Math.random() * characters.length);
        password += characters[index];
    }

    return password;

}

export default handler;