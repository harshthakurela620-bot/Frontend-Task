
function calculateGrade() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("sub1").value);
    let m2 = Number(document.getElementById("sub2").value);
    let m3 = Number(document.getElementById("sub3").value);
    let m4 = Number(document.getElementById("sub4").value);
    let m5 = Number(document.getElementById("sub5").value);

    let result = document.getElementById("result");

    // Check empty fields
    if (name.trim() === "" ||
        document.getElementById("sub1").value === "" ||
        document.getElementById("sub2").value === "" ||
        document.getElementById("sub3").value === "" ||
        document.getElementById("sub4").value === "" ||
        document.getElementById("sub5").value === "") {

        result.innerHTML = "Please fill all fields!";
        return;
    }

    // Check marks range
    let marks = [m1, m2, m3, m4, m5];

    for (let i = 0; i < marks.length; i++) {
        if (marks[i] < 0 || marks[i] > 100) {
            result.innerHTML = "Marks must be between 0 and 100!";
            return;
        }
    }

    // Calculate total
    let total = m1 + m2 + m3 + m4 + m5;

    // Calculate percentage
    let percentage = total / 5;

    // Calculate grade
    let grade;

    if (marks.some(mark => mark < 33)) {
        grade = "F";
    }
    else if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "E";
    }

    let status = grade === "F" ? "Fail" : "Pass";

    // Display result
    result.innerHTML = `
        <h3>Student Result</h3>
        <p>Name: ${name}</p>
        <p>Total Marks: ${total}/500</p>
        <p>Percentage: ${percentage.toFixed(2)}%</p>
        <p>Grade: ${grade}</p>
        <p>Status: ${status}</p>
    `;
}
