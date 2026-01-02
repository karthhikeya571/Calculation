
function calcGrade() {
   let StudentMarks = document.getElementById("marks").value;
   let totalMarks = document.getElementById("totalMarks").value;
   let marks=(StudentMarks / totalMarks) * 100;
   let grade ;
   if(marks >=90) {
    grade = "The student grade is : A";
   }
   else if(marks >=80) {
    grade = "The student grade is : B";
   } 
   else if(marks >=70) {
    grade = "The student grade is : c";
   }
   else if(marks >=60) {
    grade = "The student grade is : D";
   } 
   else if(marks >=50) {
    grade = "The student grade is : E";
   } 
   else if(marks >=40) {
    grade = "The student grade is : F";
   } 
   else {
    grade = "The student grade is : G";
   }
   document.getElementById("percentage").innerText =`The Student Percentage is: ${ marks}%`;
   document.getElementById("grade").innerText = grade;
}
