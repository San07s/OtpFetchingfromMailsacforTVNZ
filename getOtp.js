/**
 * Automates the process of fetching the first email from a public Mailsac inbox
 * and extracting its plain text body.
 * * @param {string} emailAddress - The full Mailsac email address (e.g., 'user@mailsac.com').
 * @param {string} apiKey - Your Mailsac API key.
 * @returns {Promise<string>} - A promise that resolves with the email's plain text body.
 */
async function getLatestEmailBody(emailAddress, apiKey) {
    // The base URL for Mailsac API requests.
    const baseUrl = 'https://mailsac.com/api';
    const headers = { 'Mailsac-Key': "k_XEczASsAST13zi1SIq1dgLDBthIVtMJUQE3I31" };

    // --- Step 1: Get the list of messages in the inbox ---
    console.log(`Fetching messages for inbox: ${emailAddress}`);
    try {
        const listMessagesResponse = await fetch(`${baseUrl}/addresses/${emailAddress}/messages`, { headers });
        if (!listMessagesResponse.ok) {
            throw new Error(`Failed to list messages: ${listMessagesResponse.statusText}`);
        }
        const messages = await listMessagesResponse.json();

        if (messages.length === 0) {
            console.log('No messages found in the inbox. Retrying in a few seconds...');
            // In a real-world scenario, you would implement a retry mechanism here
            // to wait for the email to arrive.
            return null; // Or throw an error for a failed test.
        }

        // The API returns messages in descending order (newest first).
        const latestMessageId = messages[0]._id;
        console.log(`Found latest message with ID: ${latestMessageId}`);

        // --- Step 2: Get the plain text body of the specific message ---
        console.log('Fetching the plain text body of the message...');
        const getBodyResponse = await fetch(`${baseUrl}/text/${emailAddress}/${latestMessageId}`, { headers });
        if (!getBodyResponse.ok) {
            throw new Error(`Failed to get message body: ${getBodyResponse.statusText}`);
        }
        const emailBody = await getBodyResponse.text();

        console.log('Successfully retrieved email body.');
        return emailBody;

    } catch (error) {
        console.error('Error fetching email from Mailsac:', error);
        throw error; // Re-throw to propagate the error.
    }
}

// --- Example Usage ---
// IMPORTANT: Replace 'YOUR_API_KEY' with a real Mailsac API key.
// The public API works for public inboxes, but a key is recommended
// to avoid throttling and to access more features.
const myApiKey = 'YOUR_API_KEY';
const myEmailAddress = 'tvnz@mailsac.com';

(async () => {
    try {
        const body = await getLatestEmailBody(myEmailAddress, myApiKey);
        if (body) {
            console.log('--- Email Body ---');
            console.log(body);
            console.log('------------------');

            // --- Step 3: Extract the OTP using a regular expression ---
            // This is a common regex to find a 6-digit number. Adjust as needed.
            const otpRegex = /\b\d{6}\b/;
            const match = body.match(otpRegex);

            if (match) {
                const otp = match[0];

                console.log(`Extracted OTP: ${otp}`);

                // IMPORTANT: Java will read this last line
                process.stdout.write(otp);

            } else {
                console.log('Could not find a 6-digit OTP in the email body.');
            }
        }
    } catch (e) {
        console.error('An unrecoverable error occurred:', e);

    }
    process.stdout.write(otp);

})();