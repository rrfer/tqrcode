import chalk from "chalk";

//Configuração do prompt
/**
 * Array containing prompt configuration for the main menu.
 * @type {Array<Object>}
 * @property {string} name - The identifier for the prompt selection
 * @property {string} description - Yellow bold text displaying menu options
 * @property {RegExp} pattern - Regular expression to validate input (only 1 or 2)
 * @property {string} message - Red bold error message for invalid input
 * @property {boolean} requred - Flag indicating if input is mandatory
 */
const mainPrompt = [
    {
        name: "select",
        description: chalk.yellow.bold ("Escolha uma opção: 1) QrCode - 2) Password"),
        pattern: /^[1-2]+$/,
        message: chalk.red.bold("Escolha apenas entre 1 e 2"),
        requred: true,
    },
];

export default mainPrompt;

//Documentação. Apenas para servir de guia
/*
 var schema = {
    properties: {
      name: {
        pattern: /^[a-zA-Z\s\-]+$/,
        message: 'Name must be only letters, spaces, or dashes',
        required: true
      },
      password: {
        hidden: true
      }
    }
  };

  //
  // Start the prompt
  //
  prompt.start();

  //
  // Get two properties from the user: name, password
  //
  prompt.get(schema, function (err, result) {
    //
    // Log the results.
    //
    console.log('Command-line input received:');
    console.log('  name: ' + result.name);
    console.log('  password: ' + result.password);
  });

*/