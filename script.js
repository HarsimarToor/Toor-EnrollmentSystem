let formData = {
    studentType: "",
    religion: "",
    civilStatus: "",
    firstName: "",
    middleName: "",
    lastName: "",
    suffix: "",
    contactNumber: "",
    birthDate: "",
    sex: "",
    email: "",
    nationality: ""
};

const form = document.getElementById('enrollmentForm');
const inputs = document.querySelectorAll('input, select');

function handleInputChange(event) {
    const {name, value} = event.target;
    formData[name] = value;
    console.log(`State updated [${name}]`, formData);
}
inputs.forEach(input => {
    input.addEventListener('input', handleInputChange);
    input.addEventListener('change', handleInputChange);
});


form.addEventListener('submit', function(event) {
    event.preventDefault();

    const requiredFields = [
        "studentType", "religion", "civilStatus", 
        "firstName", "lastName", "contactNumber", 
        "birthdate", "sex", "email", "nationality"
    ];

    let isFormValid = true;
    let missingFields = [];

    requiredFields.forEach(field => {
        if (!formData[field] || formData[field].trim() === "") {
            isFormValid = false;
            missingFields.push(field);
        }
    });

    if (isFormValid) {
        localStorage.setItem('enrollmentData', JSON.stringify(formData));

        alert("Success! Form data saved to LocalStorage.");
        console.log("Final Saved Data:", formData);
        
    } else {
        alert("Please fill in all required fields.\nMissing: " + missingFields.join(", "));
    }
});

function resetState() {
    Object.keys(formData).forEach(key => formData[key] = "");
}