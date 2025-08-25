/**
 * Creates a QR code based on user input using prompt.
 * @async
 * @function createQRCode
 * @returns {Promise<void>}
 * @description Prompts the user for QR code parameters and handles the creation process
 * using the specified prompt schema and handler function.
 */
import prompt from "prompt"
import promptQRCode from "../../prompts/prompt-qrcode.js"
import handler from "./handler.js";

async function createQRCode() {

    prompt.get(promptQRCode, handler);

}

export default createQRCode;