 const ValidationConfig = {
  formSelector: ".modal__form",
  inputSelector: ".modal__input",
  submitButtonSelector: ".modal__save-btn",
  inactiveButtonClass: "modal__save-btn_inactive",
  inputErrorClass: "modal__input_type_error",
  errorClass: "modal__error_visible"
}



const showInputError = (formElement, inputElement, errorMessage, Config) => {
    const errorMessageElId = `#${inputElement.id}-error`;
  const errorMessageEl = formElement.querySelector(errorMessageElId);
     inputElement.classList.add(Config.inputErrorClass);
    errorMessageEl.textContent = errorMessage;
    errorMessageEl.classList.add(Config.errorClass);
   
 
};

const hideInputError = (formElement, inputElement, errorMessage, Config) => {
    const errorMessageElId = `#${inputElement.id}-error`;
  const errorMessageEl = formElement.querySelector(errorMessageElId);
     inputElement.classList.remove(Config.inputErrorClass);
      errorMessageEl.classList.remove(Config.errorClass);
      errorMessageEl.textContent = "";
        
};



const checkInputValidity = (formElement, inputElement, Config) => {
  if (!inputElement.validity.valid) {
    showInputError(formElement, inputElement, inputElement.validationMessage, Config);
  } else {
    hideInputError(formElement, inputElement, inputElement.validationMessage, Config);
  }
};

const hasInvalidInput = (inputList) => {
  return inputList.some((inputElement,) => {
    return !inputElement.validity.valid;
  });
};

 const disableButton = (buttonElement, Config) => {
   
buttonElement.disabled = true;
};


const toggleButtonState = (inputList, buttonElement,Config) => {
  console.log(hasInvalidInput(inputList));
  if (hasInvalidInput(inputList)) {
    disableButton(buttonElement, Config);
    buttonElement.classList.add(Config.inactiveButtonClass);
  } else {
    buttonElement.disabled = false;
    buttonElement.classList.remove(Config.inactiveButtonClass);
    
  }
};


const setEventListeners = (formElement, Config) => {
  const inputList = Array.from(formElement.querySelectorAll(Config.inputSelector));
  const buttonElement = formElement.querySelector(Config.submitButtonSelector);

  toggleButtonState(inputList, buttonElement, Config);

  inputList.forEach((inputElement) => {
    inputElement.addEventListener("input", function () {
      checkInputValidity(formElement, inputElement, Config);
      toggleButtonState(inputList, buttonElement, Config);
    });
  });
};



 const enableValidation = (Config) => {
  const formList = document.querySelectorAll(Config.formSelector);
  formList.forEach((formElement) => {
    
    setEventListeners(formElement, Config);
  });
};

module.exports = {enableValidation, disableButton, ValidationConfig}




