/*
	Project 3
	Cyrus Gatus
	Summary:

 */





function validate(e)
{
	//	Determine if the form has errors
	if(formHasErrors()){
		// 	Prevents the form from submitting
		e.preventDefault();
		return false;
	}

	return true;
}

function formHasErrors(){
	let errorFlag = false;

	let requiredTextFields = ["name", "email", "phone", "message"];
	for (let i = 0; i < requiredTextFields.length; i++){
		let textField = document.getElementById(requiredTextFields[i]);

		if(!formFieldHasInput (textField)){
			document.getElementById(requiredTextFields[i]).style.color = "red";

			//detrermine if this is the first error
			if(!errorFlag){
				textField.focus();
			}

			//raise the error flag
			errorFlag = true;
		}
	}
}

function trim(str){
	// Uses a regex to remove spaces from a string.
	return str.replace(/^\s+|\s+$/g,"");
}


function formFieldHasInput(fieldElement){
	// Check if the text field has a value
	if ( fieldElement.value == null || trim(fieldElement.value) == "" )
	{
		// Invalid entry
		return false;
	}
	
	// Valid entry
	return true;
}





function load(){
	// Add event listener for the form submit
	document.getElementById("home").addEventListener("submit", validate);

}





// Add the event listener for the document load
document.addEventListener("DOMContentLoaded", load);