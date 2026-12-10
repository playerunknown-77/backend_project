import Mailgen from "mailgen";
import nodemailer from "nodemailer";


const sendEmail= async(option) => {
    const mailGenerator = new Mailgen({
        theme:"default",
        product:{
            name: "Task Manager",
            link:"https://taskmanagelink.com"
        }
    })
    const emailTextual=mailGenerator.generatePlaintext(option.mailgenContent) 

    const emailHtml=mailGenerator.generate(option.mailgenContent)

    const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
        user: process.env.MAILTRAP_SMTP_USER,
        pass: process.env.MAILTRAP_SMTP_PASS
    }
});

const mail = {
    from: "mail.taskmanager@example.com",
    to: option.email,
    subject: option.subject,
    text: emailTextual,
    html: emailHtml,
  };

  // 5. Send the email
  try {
    await transporter.sendMail(mail);
  } catch (error) {
    console.error(
      "Email service failed silently. Make sure you have provided your SMTP credentials in the .env file",
    );
    console.error("Error: ", error);
  }

}

const emailVerificationMailgencontent = (username, verificationurl) => {
    return{
        body: {
            name:username,
            intro:"Welcome to my App",
            action:{
                instructions: "To verify your email please click on the button",
                button:{
                    color: "#1aae5aff",
                    text:"verify your mail",
                    link: verificationurl
                }, 
            },
            outro:"need help or questions?",
        },
    };
}

const forgotPasswordMailgencontent = (username, passwordResetUrl) => {
    return{
        body: {
            name:username,
            intro:"Reset password of the account",
            action:{
                instructions: "To reset password please click on the button",
                button:{
                    color: "rgb(197, 22, 33)",
                    text:"Reset password",
                    link: passwordResetUrl
                }, 
            },
            outro:"need help or questions?",
        },
    };
}

export {emailVerificationMailgencontent, forgotPasswordMailgencontent, sendEmail}