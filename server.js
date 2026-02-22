const express =  require('express');
const fs =  require('fs');
const path = require('path');


const app = express();
const PORT = 3000;

//Middlwares integré
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//static files
app.use(express.static(path.join(__dirname, 'public')));

//route principale
app.get('/', (req, res) =>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

  
  // Contact POST
  app.post("/contact", (req, res) => {
  
    const { fullname, email, phone, subject, message } = req.body;
    console.log(req.body); // ← jereo eto

  
    // Validation champs vide
    if (!fullname || !email || !phone || !subject || !message) {
      return res.send("All fields are required.");
    }
  
    // Validation email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!emailRegex.test(email)) {
      return res.send("Invalid email format.");
    }
  
    // Prepare data
    const newMessage = {
      fullname,
      email,
      phone,
      subject,
      message,
      date: new Date()
    };

    
  
    const filePath = path.join(__dirname, "data", "contacts.json");
  
    // Read existing data
    fs.readFile(filePath, "utf8", (err, data) => {
  
      let messages = [];
  
      if (!err && data) {
        messages = JSON.parse(data);
      }
  
      messages.push(newMessage);

      
  
      // Write updated JSON
      fs.writeFile(filePath,
        JSON.stringify(messages, null, 2),
        (err) => {
          if (err) {
            return res.send("Error saving message.");
          }
          res.send("Message sent successfully!");
        }
      );
  
    });
  
});
app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});
