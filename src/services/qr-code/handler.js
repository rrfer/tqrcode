/**
 * Handles the generation of QR code based on a result object
 * @async
 * @param {Error} err - Error object if any error occurs
 * @param {Object} result - Result object containing QR code information
 * @param {number} result.type - Type of QR code (2 for small size)
 * @param {string} result.link - URL or text to be converted into QR code
 * @returns {void} - No return value, outputs QR code to console
 * @throws {Error} - Logs error message if err parameter is present
 */
import chalk from "chalk";
import qr from "qrcode-terminal";

async function handler(err, result) {
    if (err) {
        console.log("Error on application");
        return
    }

    const isSmall = result.type == 2;
    qr.generate(result.link, 
        {small: isSmall}, 
        (qrcode)=>{
            console.log(chalk.blue("QR Code gerado com sucesso!\n"));
            console.log(qrcode)
        })
}

export default handler