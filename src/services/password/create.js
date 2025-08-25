/**
 * Creates a password and logs it to the console.
 * The password is generated using the handler function.
 * Displays the process in blue text and the resulting password in green text.
 * @async
 * @function createPassword
 * @returns {Promise<void>}
 */
import chalk from "chalk";
import handler from "./handler.js";

async function createPassword(){

    console.log(chalk.blue("Password"));

    const password = await handler();
    console.log(chalk.green(`Password: ${password}`))

}

export default createPassword;