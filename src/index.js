/**
 * Main function that initializes the program and handles user choices
 * This function starts a prompt interface and processes user selection to:
 * 1. Create QR Code
 * 2. Create Password
 * 
 * @async
 * @function main
 * @returns {Promise<void>}
 * @throws {Error} When prompt encounters an error
 */
import prompt from "prompt";

import mainPrompt from "./prompts/prompt-main.js"
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {


    prompt.start();

    prompt.get(mainPrompt, async (err, choice) => {

        if (choice.select == 1) await createQRCode();
        if (choice.select == 2) await createPassword();

    });
}


main()