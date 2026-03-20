export const testTemplate = () =>  `<p>This is a test email!</p>`;

export const otpEmailTemplate = (subject, data) => {
    return `<p> ${data} This is your one time password (OTP) for ${subject} </p>`
}
