function assignedScore(score) {

    if (score >= 90) {
        return "Wow! You earned an A!";

    } else if (score >= 80) {
        return "Good job! You earned a B.";

    } else if (score >= 70) {
        return "You earned a C.";

    } else if (score >= 60) {
        return "Your grade is a D.";

    } else {
        return "Your grade is a F.";
    }

}
alert(assignedScore(50));

