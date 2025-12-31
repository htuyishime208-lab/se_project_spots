require( "../pages/index.css");
require('./validation.js');
const {enableValidation, disableButton, ValidationConfig} = require('./validation.js')
require('../utils/Api.js');
const {Api} = require('../utils/Api.js')


const initialCards= [
  {

name : "Golden Gate Bridge",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/7-photo-by-griffin-wooldridge-from-pexels.jpg",
},
{

name : "Val Thorens",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/1-photo-by-moritz-feldmann-from-pexels.jpg",
},

{
name : "Restaurant terrace",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/2-photo-by-ceiline-from-pexels.jpg",
},

{
name : "An outdoor cafe",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/3-photo-by-tubanur-dogan-from-pexels.jpg",
},
{
name : "A very long bridge, over the forest and through the trees",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/4-photo-by-maurice-laschet-from-pexels.jpg",
},

{
name : "Tunnel with morning light",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/5-photo-by-van-anh-nguyen-from-pexels.jpg",
},

{
name : "Mountain house",
link : "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/6-photo-by-moritz-feldmann-from-pexels.jpg",
},

];
 

let selectCard, selectCardId;


const api = new Api({
  baseUrl: "https://around-api.en.tripleten-services.com/v1",
  headers: {
    authorization: "9583f141-4b7d-4d87-9c18-24778bc30d9b", 
    "Content-Type": "application/json"
  }
});

api.getAppInfo()
.then(([cards])=> {
    cards.forEach(function (card){
   const cardElement= getCardElement(card);
  cardsList.prepend(cardElement);
      
});
}) 
.catch((err) => {
     console.error(err);
   });

 



//profile declaration
const editProfileBtn = document.querySelector(".profile__edit-btn");
const editProfileModal = document.querySelector("#edit-profile-modal");
const editProfileCloseBtn = editProfileModal.querySelector(".modal__close-btn");
const editProfileFormEl= editProfileModal.querySelector(".modal__form");

const editProfileNameInput = editProfileModal.querySelector("#profile-name-input");
const editProfileDescriptionInput = editProfileModal.querySelector("#profile-description-input");

const profileNameEl = document.querySelector(".profile__name");
const profileDescriptionEl = document.querySelector(".profile__description");

//avatar declaration
const avatarprofileBtn= document.querySelector(".profile__avatar-btn");
const avatarprofileimageEl = document.querySelector(".profile__avatar");
const avatarProfileModal = document.querySelector("#avatar-modal");
const avatarProfileFormEl= avatarProfileModal.querySelector(".modal__form");
const avatarSaveButton= avatarProfileModal.querySelector(".modal__save-btn");
const avatarProfileCloseBtn = avatarProfileModal.querySelector(".modal__close-btn");
const avatarprofileInput =avatarProfileModal.querySelector("#profile-avatar-input");

//new post declaration
const newPostBtn = document.querySelector(".profile__new-post-btn");
const newPostModal = document.querySelector("#edit-profile-modall");
const newPostCloseBtn= newPostModal.querySelector(".modal__close-btn");
const newPostFormEl= newPostModal.querySelector(".modal__form");
const newSaveButton= newPostModal.querySelector(".modal__save-btn");
const newPostNameInput =newPostModal.querySelector("#link-name-input");
const newPostDescriptionInput= newPostModal.querySelector("#caption-description-input");


// delete declaration

const deleteModal = document.querySelector("#delete-modal");
const deleteForm = document.querySelector(".modal__form-delete");


// preview declaration
const previewModal = document.querySelector("#preview-modall");
const previewCloseBtn = previewModal.querySelector(".modal__close-btn");
const previewCaption = previewModal.querySelector(".modal__caption");
const previewImage = previewModal.querySelector(".modal__image");


const cardTemplate= document.querySelector("#card-template").content.querySelector(".card");
const cardsList= document.querySelector(".cards__list");

function getCardElement(data){
  const cardElement= cardTemplate.cloneNode(true);
  const cardTitleEl= cardElement.querySelector(".card__title");
  const cardImageEl= cardElement.querySelector(".card__image");
  cardImageEl.src=data.link;
  cardImageEl.alt=data.name;
  cardTitleEl.textContent=data.name;
  



  // code to like card

  //const cardLikeBtn=cardElement.querySelector(".card__like-btn");


// Function to toggle like
function toggleLike(cardId, likeButton) {
  const isActive = likeButton.classList.contains("card__like-btn_active");

  if (isActive) {
    // If active, send DELETE request
    api.removeLike(cardId)
      .then((data) => {
        console.log("Like removed:", data);
        likeButton.classList.remove("card__like-btn_active");
      })
      .catch((err) => console.error(err));
  } else {
    // If not active, send PUT request
    api.addLike(cardId)
      .then((data) => {
        console.log("Like added:", data);
        likeButton.classList.add("card__like-btn_active");
      })
      .catch((err) => console.error(err));
  }
}

  // Example DOM binding
document.querySelectorAll(".card__like-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
   const cardId = btn.dataset.cardId; // e.g., <button data-card-id="123">
    toggleLike(cardId, btn);
  });
});


 /*const cardLikeBtn=cardElement.querySelector(".card__like-btn");
    
  cardLikeBtn.addEventListener('click', async () => {
    selectCardId=id, isliked;

 try {
      if (cardLikeBtn.classList.contains("card__like-btn_active")) {
        // Already liked → send DELETE request to unlike
        const response = await fetch(api.changeLikeStatus(data._id));
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        cardLikeBtn.classList.remove("card__like-btn_active");
        console.log('Unliked successfully');
      } else {
        // Not liked → send PUT request to like
        const response = await fetch(api.changeLikeStatus(data._id));
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        cardLikeBtn.classList.add("card__like-btn_active");
        console.log('Liked successfully');
      }
    } catch (err) {
      console.error('Request failed:', err);
    }
  });*/







//code to delete Card

const cardDeleteBtn=cardElement.querySelector(".card__delete-btn");

function handleDeleteSubmit(evt){
  evt.preventDefault();
  api.deleteCard(selectCardId)
  .then(() =>{})
  .catch(console.error);
}

function handleDeleteCard(cardElement, cardId){
  selectCard=cardElement;
  selectCardId=cardId;
  openModal(deleteModal);
}
cardDeleteBtn.addEventListener("click", () =>{
  handleDeleteCard(cardElement, data._id)

  
});



cardDeleteBtn.addEventListener("submit",handleDeleteSubmit);

//image preview code 
cardImageEl.addEventListener("click", () =>{
  previewImage.src=data.link;
  previewImage.alt=data.name;
  previewCaption.textContent=data.name;
  openModal(previewModal);
});
  return(cardElement);

}
previewCloseBtn.addEventListener("click", function () {
    closeModal(previewModal);
});



//function to open modal
function openModal(modal){
  modal.classList.add("modal_is-opened");
}

function closeModal(modal){
  modal.classList.remove("modal_is-opened");
}


//edit profile code 
editProfileBtn.addEventListener("click", function () {
    openModal(editProfileModal);
    editProfileNameInput.value=profileNameEl.textContent;
    editProfileDescriptionInput.value=profileDescriptionEl.textContent;
 });
editProfileFormEl.addEventListener('submit', handleProfileFormSubmit);
function handleProfileFormSubmit(evt) {
  evt.preventDefault(); 

const submitBtn=evt.submitter;
submitBtn.textContent="Saving..."


setTimeout(() => {
  submitBtn.disabled = true; 

      }, 10000);

 
  api.editUserInfo({name: editProfileNameInput.value, about: editProfileDescriptionInput.value }).then((data)=>{
profileNameEl.textContent= editProfileNameInput.value;
profileDescriptionEl.textContent=editProfileDescriptionInput.value;
 })
 .catch(console.error)
 .finally(() =>{
  submitBtn.textContent="Save";
 });
 

 editProfileModal.classList.remove("modal_is-opened");
}
editProfileCloseBtn.addEventListener("click", function () {
    closeModal(editProfileModal);
});


//new post code
newPostBtn.addEventListener("click", function(){
  openModal(newPostModal);
 });
newPostFormEl.addEventListener('submit', handleAddCardSubmit);
function handleAddCardSubmit(evt) {
  evt.preventDefault(); 

const submitBtn=evt.submitter;
submitBtn.textContent="Saving..."
submitBtn.disabled = true; 

setTimeout(() => {
        submitBtn.disabled = false;
      }, 10000);


  /*api.postCard({Name: newPostDescriptionInput.value,  link: newPostNameInput.value }).then((data)=>{
      /*newPostNameInput.value = '';
    newPostDescriptionInput.value = '';
      cardsList.prepend(data);


  evt.target.reset();
 })
 .catch(console.error)
  .finally(() =>{
  submitBtn.textContent="Save";
 });*/

api.postCard({Name: newPostDescriptionInput.value,  link: newPostNameInput.value }).then((data)=>{
const cardElement= getCardElement(

    {
      Name: newPostDescriptionInput.value,
      link: newPostNameInput.value,
    }
  );
  cardsList.prepend(cardElement);
  evt.target.reset();
})
 .catch(console.error)
  disableButton(newSaveButton, ValidationConfig);
  newPostModal.classList.remove("modal_is-opened");
}
newPostCloseBtn.addEventListener("click", function () {
    closeModal(newPostModal);
});



// avatar code

avatarprofileBtn.addEventListener("click", function () {
    openModal(avatarProfileModal);
    
 });

 avatarProfileFormEl.addEventListener('submit', handleAddAvatarSubmit);
function handleAddAvatarSubmit(evt) {
  evt.preventDefault(); 
  
  api.editavatarInfo({avatar: avatarprofileInput.value }).then((data)=>{
    avatarprofileimageEl.src=avatarprofileInput.value;


 })
 .catch(console.error);
avatarProfileModal.classList.remove("modal_is-opened");
}
avatarProfileCloseBtn.addEventListener("click", function () {
    closeModal(avatarProfileModal);
});


/*initialCards.forEach(function (card){
 
  const cardElement= getCardElement(card);
  cardsList.prepend(cardElement);
  
      
});*/

enableValidation(ValidationConfig);


