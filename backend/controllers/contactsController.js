const {rateLimit} = require("express-rate-limit");
const { body, validationResult, matchedData } = require("express-validator");
const {getAllContacts, createContact} = require("../db/queries");

const contactLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 2, // 5 requests per window per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many contact requests. Please try again later."
  }
});

const validateContact = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required.")
    .custom(value => {
      const nameRegex = /^[a-zăîâșțĂÎÂȘȚ][a-zîâșțĂÎÂȘȚ\s\-\']*[a-zîâșțĂÎÂȘȚ]$/i;
      if(!nameRegex.test(value)){
        throw new Error("Name can only contain letters, spaces, hyphens and apostrophes.");
      }
      return true;
    }),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Email must follow this format: example@email.dom"),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required."),
];



exports.contactsGet = async (req, res, next) => {
  try {
    const contacts = await getAllContacts();

    if(!contacts){
      throw new Error("Could not get contacts. Please try again later.");
    }

    const response = contacts.map(c => {

      const newContact = {
        id: c.id,
        name: c.name,
        email: c.email,
        contactText: c.contact_text
        
      }
      return newContact;
    });

    res.json(response);

  } catch (err) {
    next(err);
  }
}


exports.contactsPost = [contactLimiter, validateContact, async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // console.log("uite aicea erori", errors.array());
    return res.status(400).json({success: false, validationErrors: errors.array()});
  }

  try {
    const { name, email, message } = matchedData(req);
    const reqBody = { name, email, contactText: message }

    await createContact(reqBody);

    
    // console.log("uite aicea contactu", reqBody);
    res.json({success: true, message: "Sent successfully!" });
    // throw new Error("Something went wrong. Please try again later.");
  } catch (err) {
    next(err);
  }
}];