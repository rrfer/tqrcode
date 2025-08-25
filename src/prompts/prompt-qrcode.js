/**
 * Array of prompt configurations for QR code generation
 * @constant {Array<Object>} promptQRCode
 * @property {Object} promptQRCode[0] - First prompt for the URL input
 * @property {string} promptQRCode[0].name - Name identifier for the URL input ("link")
 * @property {string} promptQRCode[0].description - Yellow bold text prompting for URL input
 * @property {Object} promptQRCode[1] - Second prompt for QR code type selection
 * @property {string} promptQRCode[1].name - Name identifier for type selection ("type")
 * @property {string} promptQRCode[1].description - Yellow bold text prompting for QR code type
 * @property {RegExp} promptQRCode[1].pattern - Regular expression to validate input (1 or 2)
 * @property {string} promptQRCode[1].message - Red bold error message for invalid input
 * @property {boolean} promptQRCode[1].required - Indicates if the field is mandatory
 */
import chalk from "chalk";

const promptQRCode = [
    {
        name: "link",
        description: chalk.yellow.bold("Digite o link para gerar o QR Code")
    },
    {name: 'type,',
     description: chalk.yellow.bold("Escolha o tipo de QRCode: 1) Normal - 2) Terminal"),
     pattern: /^[1-2]+$/,
     message: chalk.red.bold("Escolha somente entre 1 e 2"),
     required: true
    }
];

export default promptQRCode;