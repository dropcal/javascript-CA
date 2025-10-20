const convertToLowercase = () => {
    let lowerCaseInput = lowercaseInput.value; // get value from input element
    let resultLowercase = lowerCaseInput.toLowerCase(); // converts to lowercase using .toLowerCase
    displayLowercase.innerHTML = resultLowercase // outputs the result
}


const trimExtraSpaces = () => {
    let trimExtraSpacesInput = trimspacesinput.value;
    let result = trimExtraSpacesInput.trim();
    displayTrimExtraSpacesResult.innerHTML = result
}


const evenItemsDiscount = () => {
    let evenItemsDiscountInput = Number(evenitemsinput.value);
    if (evenItemsDiscountInput > 0) {
        if (evenItemsDiscountInput % 2 === 0) {
            displayEvenItemsDiscountResult.innerHTML = 'You are eligible for the discount'
        } else {
            displayEvenItemsDiscountResult.innerHTML = 'You are not eligible for the discount'
        }
    } else {
        displayEvenItemsDiscountResult.innerHTML = 'Cart is Empty'
    }
}

// weather system
const wetherSystemDegres = () => {
    let wetherSystemDegresinput = Number(wethersystemdegres.value);
    if (wetherSystemDegresinput <= 19) {
        displaywetherSystemDegresResult.innerHTML = 'Weather is cold'
    } else if (wetherSystemDegresinput >= 20 && wetherSystemDegresinput <= 28) {
        displaywetherSystemDegresResult.innerHTML = 'Weather is warm'

    } else {
        displaywetherSystemDegresResult.innerHTML = 'Weather is hot'

    }

}

// bmi calculator
const bmiCalculator = () => {
    let height = heightInput.value;
    let weight = weightInput.value;

    if (height !== "" || weight !== "") {
        let bmiValue = weight / height ** 2
        if (bmiValue < 18.5) {
            bmiResult.innerHTML = " You are Underweight, Eat more"
        } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
            bmiResult.innerHTML = "You are Normal Weight, Keep it up"
        } else if (bmiValue >= 25 && bmiValue <= 29.9) {
            bmiResult.innerHTML = "You are Overweight . Eat less"
        } else {
            bmiResult.innerHTML = "You are Obese . You are in trouble you fat pig"
        }
    } else {
        bmiResult.innerHTML = "Please input your weight and height"
    }
}

const weightChecker = () => {
    let weight = weightCheckerInput.value;
    if (weight < 20) {
        weightCheckerResult.innerHTML = "ÜnderWeight"
    } else if (weight >= 20 && weight <= 30) {
        weightCheckerResult.innerHTML = "Allowed"
    } else {
        weightCheckerResult.innerHTML = "Overweight"
    }
}

const emailChecker = () => {
    let email = emailInput.value;
    //  if(emai)
}

const gradeChecker = () => {
    let grade = gradeInput.value;
    if (grade >= 70 && grade <= 100) {
        gradeCheckerResult.innerHTML = "A (Excellent)🥳"
    } else if (grade >= 60 && grade <= 69) {
        gradeCheckerResult.innerHTML = "B (Very Good)😊"
    } else if (grade >= 50 && grade <= 59) {
        gradeCheckerResult.innerHTML = "C (Good😁)"
    } else if (grade >= 40 && grade <= 49) {
        gradeCheckerResult.innerHTML = " D (Pass)😕"
    } else (
        gradeCheckerResult.innerHTML = "F (fail)😔"
    )
}

const discountChecker = () => {
    let discount = priceofgoods.value;
    if (discount < 5000) {
        discountPriceResult.innerHTML = "Sorry No discount";
    } else if (discount >= 5000 && discount <= 10000) {
        discountPriceResult.innerHTML = "You are entitled to 5% discount";
    } else if (discount > 10000 && discount <= 20000) {
        discountPriceResult.innerHTML = "You are entitled to 10% discount";
    }
    else if (discount > 20000) {
        discountPriceResult.innerHTML = "You are entitled to 15% discount";
    }
}

const courseChecker = () => {
    let courseInput = course.value;
    let jambScore = jambInput.value;
    // console.log(courseInput)
    if (courseInput !== "" && jambScore !== "") {
        if (courseInput === "medicine" && jambScore >= 280) {
            courseCheckerResult.innerHTML = "You are eligble for this course"
        } else if (courseInput === "Engineering" && jambScore >= 250) {
            courseCheckerResult.innerHTML = "You are eligble for this course"
        } else if (courseInput === "Sciences" && jambScore >= 220) {
            courseCheckerResult.innerHTML = "You are eligble for this course"
        } else if (courseInput === "Arts" && jambScore >= 200) {
            courseCheckerResult.innerHTML = "You are eligble for this course"
        } else {
            courseCheckerResult.innerHTML = "You are not eligble this course. Try again next year"
        }
    } else {
        courseCheckerResult.innerHTML = "Please enter valid details 🙏"
    }

}


const inecSystem = () => {
    let age = inecsysyteminput.value;
    if(age > 18){
        checkEligibilityResult.innerHTML = "You are eligible to vote"
    }else{
        checkEligibilityResult.innerHTML = `You are not eligible to vote , come back in ${18 -age} years`
    }
}