/**
 * Generates an array of permitted characters for password generation based on environment variables.
 * @async
 * @function permitedCharacters
 * @returns {Promise<string[]>} Array containing permitted characters based on environment configuration
 * @description The function checks the following environment variables:
 * - UPPERCASE_LETTERS: When "true", includes A-Z
 * - LOWERCASE_LETTERS: When "true", includes a-z
 * - NUMBERS: When "true", includes 0-9
 * - SPECIAL_CHARACTERS: When "true", includes special characters (%$&!@?~|()-_#)
 */
export async function permitedCharacters() {

    let permited = [];

    if (process.env.UPPERCASE_LETTERS === "true") {
        permited.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }
    if (process.env.LOWERCASE_LETTERS === "true") {
        permited.push(..."abcdefghijklmnopqrstuvwxyz");
    }
    if (process.env.NUMBERS == "true") {
        permited.push(..."0123456789");
    }
    if (process.env.SPECIAL_CHARACTERS === "true") {
        permited.push(..."%$&!@?~|()-_#");
    }
    return permited;
}
