const fs = require("fs");
const path = require("path");

const studentFilePath = path.join(__dirname, "data", "student.txt");

fs.readFile(studentFilePath, "utf8", (error, studentData) => {
  if (error) {
    console.error("Error reading student file:", error.message);
    return;
  }

  console.log("Student Details:");
  console.log(studentData.trim());
  console.log(`\nFile Name: ${path.basename(studentFilePath)}`);
  console.log(`Directory: ${path.dirname(studentFilePath)}`);
  console.log(`File Extension: ${path.extname(studentFilePath)}`);
});