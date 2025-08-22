// PDF 2
// ANSWER NO 01

const totalMarks = 300;

 let english = 75;
 let math = 80;
 let urdu = 90;

 let obtainedMarks = english + math + urdu;
 let percentage = (obtainedMarks / totalMarks) * 100;

 let grade;
 if (percentage >= 80) {
        grade = "A+";
 } else if (percentage >= 70) {
        grade = "A";
 } else if (percentage >= 60) {
        grade = "B";
 } else if (percentage >= 50) {
        grade = "C";
 } else {
        grade = "Fail";
 }

 const result = `
            <h2>Student Marksheet</h2>
            <p><b>English:</b> ${english}</p>
            <p><b>Math:</b> ${math}</p>
            <p><b>Urdu:</b> ${urdu}</p>
            <p><b>Total Marks:</b> ${totalMarks}</p>
            <p><b>Obtained Marks:</b> ${obtainedMarks}</p>
            <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
            <p><b>Grade:</b> ${grade}</p>
        `;
        document.write(result)

// ANSWER NO 02

