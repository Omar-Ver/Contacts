// All inputs variables
const contactNameInput = document.getElementById("contactName");
const contactPhoneInput = document.getElementById("contactPhone");
const contactEmailInput = document.getElementById("contactEmail");
const contactAddressInput = document.getElementById("contactAddress");
const contactGroupInput = document.getElementById("contactGroup");
const contactNotesInput = document.getElementById("contactNotes");
const contactSearchInput = document.getElementById("searchInput");
const contactImgInput = document.getElementById("avatarInput");
const contactFavoriteInput = document.getElementById("contactFavorite");
const contactEmergencyInput = document.getElementById("contactEmergency");



// Variable for edit function to be called
var updateIndex;


// Display modal for add & edit
 const contactModal = document.getElementById("contactModal");
const editmodal = document.getElementById("modalTitle")
console.log(contactImgInput.value);

// Contact lists of objs
var contactsList;

// Condition to call local storage if found || return empty array list
if (localStorage.getItem("contacts") == null) {
  var contactsList = [];
} else {
  contactsList = JSON.parse(localStorage.getItem("contacts"));
  updateContactCount()
  
  display();

  displayFavorites();
  displayEmergency()
}

// Functions
// When click Save contacts
function saveContacts() {
 

  if(contactNameInput.classList.contains("is-valid")&&
  contactPhoneInput.classList.contains("is-valid")&&
  contactEmailInput.classList.contains("is-valid")&&
  contactAddressInput.classList.contains("is-valid")&&
  // contactGroupInput.classList.contains("is-valid")&&
  contactNotesInput.classList.contains("is-valid")){


   Swal.fire({
  title: "Successfully Saved!",
  text: "Your contact was saved successfully!",
  icon: "success"
});

      var contacts = {
    fullName: contactNameInput.value,
    phoneNum: contactPhoneInput.value,
    mailAddress: contactEmailInput.value,
    originalAddress: contactAddressInput.value,
    groupCat: contactGroupInput.value,
    Notes: contactNotesInput.value,
    Img: `images/${contactImgInput.files[0]?.name  || "avatar-4.jpg"}`,
    isFavorite: contactFavoriteInput.checked,
    isEmergency: contactEmergencyInput.checked,

  };

  contactsList.push(contacts);
  
  // Displaying
  display();
  displayFavorites();
  displayEmergency()
  updateContactCount()
// Saving in storage
  localStorage.setItem("contacts", JSON.stringify(contactsList));

 // Reset function for current data
  reset();
   closeModal()

    
  } 

}

// Display Function
function display() {
  var mainDisplay = "";

  if (contactsList.length === 0) {

    mainDisplay = `
<div class="col-12 py80">
                  <div
                    class="rounded-3 w80 h80 mx-auto mb-4 d-flex justify-content-center align-items-center bg-gray-100"
                  >
                    <i class="fa-solid fa-address-book text-gray-400 f30"></i>
                  </div>

                  <p class="text-gray-500 fw-medium">No contacts found</p>

                  <p class="text-gray-400 f14 mt-1">
                    Click "Add Contact" to get started
                  </p>
                </div>
                
                `;
  } else {
    for (var i = 0; i < contactsList.length; i++) {

      const isFav = contactsList[i].isFavorite;
        const isEmer = contactsList[i].isEmergency;

      mainDisplay += `

                  <div class="col-6">
                  <div
                    class="group bg-white rounded-4 custom-gray-border shadow-regular overflow-hidden h-100 d-flex flex-column"
                  >
                    <!-- Header -->
                    <div class="p-4 pb-3">
                      <div class="d-flex align-items-start gap-3">
                        <div class="position-relative flex-shrink-0">
                          <div
                            class="w56 h56 f18 rounded-4 d-flex align-items-center text-white justify-content-center bg-danger fw-semibold shadow-sm"
                          >
                            <img src="${contactsList[i].Img}" 
                            onerror="this.outerHTML='<div class=initials rounded-4>OO</div>'"
                            class="w-100 h-100 object-fit-cover rounded-4"/>
                          </div>

                         ${isEmer ? `
                                <div class="position-absolute custom-p2 h20 w20 bg-linear-redtored rounded-circle d-flex align-items-center justify-content-center">
                                    <i class="fa-solid fa-heart-pulse text-lg-center text-white f8"></i>
                                </div>
                            ` : ''}

                         ${isFav ? `
                                <div class="position-absolute custom-p1 w20 h20 bg-linear-yellowtoyellow rounded-circle d-flex align-items-center justify-content-center">
                                    <i class="fa-solid fa-star text-lg-center f8 text-white"></i>
                                </div>
                            ` : ''}
                        </div>
                        <div class="min-width-0 pt-1 w-100">
                          <h3
                            class="fw-semibold text-gray-900 f16 text-truncate text-start"
                          >
                            ${contactsList[i].fullName}
                          </h3>
                          <div class="d-flex align-items-center gap-2 mt-1">
                            <div
                              class="w24 h24 rounded-1 bg-blue-100 d-flex align-items-center justify-content-center"
                            >
                              <i class="fa-solid fa-phone f9 text-blue-600"></i>
                            </div>
                            <span class="text-gray-500 f14 text-truncate"
                              >${contactsList[i].phoneNum}</span
                            >
                          </div>
                        </div>
                      </div>

                      <!-- Contact Details -->
                      <div class="mt-3">
                        <div class="d-flex align-items-center gap-2 mb-2">
                          <div
                            class="w28 h28 rounded-3 bg-violet-100 d-flex align-items-center justify-content-center bg-violet-50"
                          >
                            <i
                              class="fa-solid fa-envelope text-lg-center text-violet-600 f11"
                            ></i>
                          </div>
                          <span class="text-gray-500 f14 text-truncate"
                            >${contactsList[i].mailAddress}</span
                          >
                        </div>

                        <div class="d-flex align-items-center gap-2">
                          <div
                            class="w28 h28 rounded-3 bg-emerald-100 d-flex align-items-center justify-content-center bg-emerald-50"
                          >
                            <i
                              class="fa-solid fa-location-dot text-lg-center text-emerald-600 f11"
                            ></i>
                          </div>
                          <span class="text-gray-500 f14 text-truncate"
                            >${contactsList[i].originalAddress}</span
                          >
                        </div>
                      </div>

                      <div class="d-flex flex-wrap gap-2 mt-3">
                      ${contactsList[i].groupCat ? `
                        <span
                          class="d-inline-flex align-items-center px-2 py-1 bg-gray-100 text-gray-700 f11 fw-medium rounded-4 text-capitalize"
                          >${contactsList[i].groupCat}</span
                        >`:''}
                       ${isEmer ? `
                            <span class="d-inline-flex align-items-center gap-1 px-2 py-1 bg-linear-rose text-rose-600 f11 fw-medium rounded-4 text-capitalize">
                                <i class="fa-solid fa-heart-pulse text-lg-center text-red-500 f11"></i>Emergency
                            </span>
                        ` : ''}
                      </div>
                    </div>

                    <!-- Actions Footer -->
                    <div
                      class="custom-gray-border px-4 py-2.5 d-flex align-items-center justify-content-between"
                    >
                      <div class="d-flex align-items-center gap-2 my-2">
                        <a
                          href=""
                          class="w36 h36 bg-emerald-50 hover-bg-green transition-all text-emerald-600 rounded-3 d-flex align-items-center justify-content-center cursor-pointer"
                          title="Call"
                        >
                          <i class="fa-solid fa-phone f14 text-emerald-600"></i>
                        </a>

                        <button
                          class="border-0 h36 w36 hover-bg-violet rounded-3 d-flex align-items-center justify-content-center cursor-pointer text-violet-600 bg-violet-50"
                          title="Email"
                        >
                          <i class="fa-solid fa-envelope f14"></i>
                        </button>
                      </div>
                      <div class="d-flex align-items-center gap-1">
                        <button
                          onclick="toggleFavorite(${i})"
                          class="border-0 w36 h36 ${isFav ? 'text-amber-400 bg-amber-50' : 'text-gray-400 bg-gray-50'} hover-bg-yellowish rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                          title="${isFav ? 'Remove Favorite' : 'Mark as Favorite'}"
                        >
                          <i class="fa-solid fa-star text-lg-center"></i>
                        </button>
                        <button
                         onclick="toggleEmergency(${i})"
                            class="border-0 w36 h36 ${isEmer ? 'text-red-500 bg-rose-50' : 'text-gray-400 bg-gray-50'} hover-bg-reddish rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                            title="${isEmer ? 'Remove Emergency' : 'Mark as Emergency'}"
                        >
                          <i class="fa-solid fa-heart-pulse text-lg-center"></i>
                        </button>
                        <button
                          onclick="edit(${i})"
                          class="border-0 hover-bg-text-blue w36 h36 bg-gray-50 text-gray-500 rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                          title="Edit"
                        >
                          <i class="fa-solid fa-pen text-gray-500"></i>
                        </button>
                        <button
                          onclick="contactDelete(${i})"
                          class="border-0 hover-bg-text-red w36 h36 bg-gray-50 text-gray-500 rounded-3 hover:bg-rose-50 hover:text-rose-600 transition-all flex align-items-center justify-content-center cursor-pointer"
                          title="Delete"
                        >
                          <i class="fa-solid fa-trash text-gray-500"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>


`;
    }
  }

  document.getElementById("cDisplay").innerHTML = mainDisplay;
}

// Clear function
function reset() {
  contactNameInput.value = null;
  contactPhoneInput.value = null;
  contactEmailInput.value = null;
  contactAddressInput.value = null;
  contactGroupInput.value = null;
  contactNotesInput.value = null;
  contactImgInput.value = null;
  contactFavoriteInput.checked = false;
  contactEmergencyInput.checked = false;


// Removing Validation

contactNameInput.classList.remove("is-valid")
contactPhoneInput.classList.remove("is-valid")
contactEmailInput.classList.remove("is-valid")
contactAddressInput.classList.remove("is-valid")
contactNotesInput.classList.remove("is-valid")

}

//Delete Contact
function contactDelete(deletedIndex) {

    Swal.fire({
    title: "Are you sure?",
    text: "This contact will be permanently deleted.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete"
  }).then((result) => {
    if (result.isConfirmed) {

  contactsList.splice(deletedIndex, 1);
   localStorage.setItem("contacts", JSON.stringify(contactsList));


  display();
displayFavorites();
displayEmergency()
  updateContactCount()



      Swal.fire({
        icon: "success",
        title: "Deleted!",
        showConfirmButton: false,
        timer: 1000
      });
    }
  });
 
}


//Search Contact
function search() {
  var searchedValue = contactSearchInput.value;

  var mainDisplay = "";

  for (var i = 0; i < contactsList.length; i++) {
    var contact = contactsList[i];
    if (
      contact.fullName.toLowerCase().includes(searchedValue) ||
            contact.phoneNum.toLowerCase().includes(searchedValue) ||
            contact.mailAddress.toLowerCase().includes(searchedValue) ||
            contact.originalAddress.toLowerCase().includes(searchedValue)
    ) {

      const isFav = contact.isFavorite;
            const isEmer = contact.isEmergency;
      mainDisplay += `

                  <div class="col-6">
                  <div
                    class="group bg-white rounded-4 custom-gray-border shadow-regular overflow-hidden h-100 d-flex flex-column"
                  >
                    <!-- Header -->
                    <div class="p-4 pb-3">
                      <div class="d-flex align-items-start gap-3">
                        <div class="position-relative flex-shrink-0">
                          <div
                            class="w56 h56 f18 rounded-4 d-flex align-items-center justify-content-center bg-black fw-semibold shadow-sm"
                          >
                            <img src="${contactsList[i].Img}" 
                            onerror="this.outerHTML='<div class=initials rounded-4>OO</div>'"
                            class="w-100 h-100 object-fit-cover rounded-4"/>
                          </div>

                          ${isEmer ? `
                                    <div class="position-absolute custom-p2 h20 w20 bg-linear-redtored rounded-circle d-flex align-items-center justify-content-center">
                                        <i class="fa-solid fa-heart-pulse text-lg-center text-white f8"></i>
                                    </div>
                                ` : ''}

                          ${isFav ? `
                                    <div class="position-absolute custom-p1 w20 h20 bg-linear-yellowtoyellow rounded-circle d-flex align-items-center justify-content-center">
                                        <i class="fa-solid fa-star text-lg-center f8 text-white"></i>
                                    </div>
                                ` : ''}
                        </div>
                        <div class="min-width-0 pt-1 w-100">
                          <h3
                            class="fw-semibold text-gray-900 f16 text-truncate text-start"
                          >
                            ${contactsList[i].fullName}
                          </h3>
                          <div class="d-flex align-items-center gap-2 mt-1">
                            <div
                              class="w24 h24 rounded-1 bg-blue-100 d-flex align-items-center justify-content-center"
                            >
                              <i class="fa-solid fa-phone f9 text-blue-600"></i>
                            </div>
                            <span class="text-gray-500 f14 text-truncate"
                              >${contactsList[i].phoneNum}</span
                            >
                          </div>
                        </div>
                      </div>

                      <!-- Contact Details -->
                      <div class="mt-3">
                        <div class="d-flex align-items-center gap-2 mb-2">
                          <div
                            class="w28 h28 rounded-3 bg-violet-100 d-flex align-items-center justify-content-center bg-violet-50"
                          >
                            <i
                              class="fa-solid fa-envelope text-lg-center text-violet-600 f11"
                            ></i>
                          </div>
                          <span class="text-gray-500 f14 text-truncate"
                            >${contactsList[i].mailAddress}</span
                          >
                        </div>

                        <div class="d-flex align-items-center gap-2">
                          <div
                            class="w28 h28 rounded-3 bg-emerald-100 d-flex align-items-center justify-content-center bg-emerald-50"
                          >
                            <i
                              class="fa-solid fa-location-dot text-lg-center text-emerald-600 f11"
                            ></i>
                          </div>
                          <span class="text-gray-500 f14 text-truncate"
                            >${contactsList[i].originalAddress}</span
                          >
                        </div>
                      </div>

                      <div class="d-flex flex-wrap gap-2 mt-3">
                      ${contactsList[i].groupCat ? `
                        <span
                          class="d-inline-flex align-items-center px-2 py-1 bg-gray-100 text-gray-700 f11 fw-medium rounded-4 text-capitalize"
                          >${contactsList[i].groupCat}</span
                        >`:''}
                      ${isEmer ? `
                                <span class="d-inline-flex align-items-center gap-1 px-2 py-1 bg-linear-rose text-rose-600 f11 fw-medium rounded-4 text-capitalize">
                                    <i class="fa-solid fa-heart-pulse text-lg-center text-red-500 f11"></i>Emergency
                                </span>
                            ` : ''}
                      </div>
                    </div>

                    <!-- Actions Footer -->
                    <div
                      class="custom-gray-border px-4 py-2.5 d-flex align-items-center justify-content-between"
                    >
                      <div class="d-flex align-items-center gap-2 my-2">
                        <a
                          href=""
                          class="w36 h36 bg-emerald-50 hover-bg-green transition-all text-emerald-600 rounded-3 d-flex align-items-center justify-content-center cursor-pointer"
                          title="Call"
                        >
                          <i class="fa-solid fa-phone f14 text-emerald-600"></i>
                        </a>

                        <button
                          class="border-0 h36 w36 hover-bg-violet rounded-3 d-flex align-items-center justify-content-center cursor-pointer text-violet-600 bg-violet-50"
                          title="Email"
                        >
                          <i class="fa-solid fa-envelope f14"></i>
                        </button>
                      </div>
                      <div class="d-flex align-items-center gap-1">
                        <button
                         onclick="toggleFavorite(${i})"
                                class="border-0 w36 h36 ${isFav ? 'text-amber-400 bg-amber-50' : 'text-gray-400 bg-gray-50'} hover-bg-yellowish rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                                title="${isFav ? 'Remove Favorite' : 'Mark as Favorite'}"
                        >
                          <i class="fa-solid fa-star text-lg-center"></i>
                        </button>
                        <button
                         onclick="toggleEmergency(${i})"
                                class="border-0 w36 h36 ${isEmer ? 'text-red-500 bg-rose-50' : 'text-gray-400 bg-gray-50'} hover-bg-reddish rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                                title="${isEmer ? 'Remove Emergency' : 'Mark as Emergency'}"
                        >
                          <i class="fa-solid fa-heart-pulse text-lg-center"></i>
                        </button>
                        <button
                          onclick="edit(${i})"
                          class="border-0 hover-bg-text-blue w36 h36 bg-gray-50 text-gray-500 rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                          title="Edit"
                        >
                          <i class="fa-solid fa-pen text-gray-500"></i>
                        </button>
                        <button
                          onclick="contactDelete(${i})"
                          class="border-0 hover-bg-text-red w36 h36 bg-gray-50 text-gray-500 rounded-3 hover:bg-rose-50 hover:text-rose-600 transition-all flex align-items-center justify-content-center cursor-pointer"
                          title="Delete"
                        >
                          <i class="fa-solid fa-trash text-gray-500"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>


`;
    }
  }

  if(mainDisplay===""){

    document.getElementById("cDisplay").innerHTML = 
    `
    <div class="col-12 py80">
                  <div
                    class="rounded-3 w80 h80 mx-auto mb-4 d-flex justify-content-center align-items-center bg-gray-100"
                  >
                    <i class="fa-solid fa-address-book text-gray-400 f30"></i>
                  </div>

                  <p class="text-gray-500 fw-medium">No contacts found</p>

                  <p class="text-gray-400 f14 mt-1">
                    Click "Add Contact" to get started
                  </p>
                </div>
    `

  }
  else {

      document.getElementById("cDisplay").innerHTML = mainDisplay;
  }

}

// Showing contact modal
function addContacts() {
  const contactModal = document.getElementById("contactModal");
  contactModal.classList.remove("d-none");
  document.getElementById("modalTitle").textContent = "Add Contact";
  document.getElementById("saveButton").setAttribute("onclick", "saveContacts()");
  

}

// Removing add contacts modal
function closeModal() {
  const modal = document.getElementById("contactModal");
  modal.classList.add("d-none");
    reset()
}


// Edit function
function edit(editIndex){

  contactModal.classList.remove("d-none");
  updateIndex = editIndex

  editmodal.textContent ="Edit Contact"

  document.getElementById("saveButton").setAttribute("onclick","update()")

  contactNameInput.value = contactsList[editIndex].fullName
  contactPhoneInput.value = contactsList[editIndex].phoneNum
  contactEmailInput.value = contactsList[editIndex].mailAddress
  contactAddressInput.value = contactsList[editIndex].originalAddress
  contactGroupInput.value = contactsList[editIndex].groupCat
  contactNotesInput.value = contactsList[editIndex].Notes
  contactFavoriteInput.checked = contactsList[editIndex].isFavorite || false;
  contactEmergencyInput.checked = contactsList[editIndex].isEmergency || false;

  validation(contactNameInput);
  validation(contactPhoneInput);
  validation(contactEmailInput);
  validation(contactAddressInput);
  validation(contactNotesInput);

}


// Update function
function update(){

  if (
    contactNameInput.classList.contains("is-valid") &&
    contactPhoneInput.classList.contains("is-valid") &&
    contactEmailInput.classList.contains("is-valid") &&
    contactAddressInput.classList.contains("is-valid") &&
    contactNotesInput.classList.contains("is-valid")
  ) {

  let imagePath = contactsList[updateIndex].Img;
    if (contactImgInput.files.length > 0) {
        imagePath = `images/${contactImgInput.files[0].name}`;
    }

  contactsList[updateIndex].fullName = contactNameInput.value
  contactsList[updateIndex].phoneNum = contactPhoneInput.value
  contactsList[updateIndex].mailAddress = contactEmailInput.value
  contactsList[updateIndex].originalAddress = contactAddressInput.value
  contactsList[updateIndex].groupCat = contactGroupInput.value
  contactsList[updateIndex].Notes = contactNotesInput.value
  contactsList[updateIndex].isFavorite = contactFavoriteInput.checked;
  contactsList[updateIndex].isEmergency = contactEmergencyInput.checked;
  contactsList[updateIndex].Img = imagePath; 



  localStorage.setItem("contacts",JSON.stringify(contactsList) )
  display()
  displayFavorites();
  displayEmergency()
  closeModal()
  reset()

    Swal.fire({
        title: "Successfully Updated!",
        text: "Your contact was updated successfully!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
    });
  } else {
   
    Swal.fire({
        title: "Validation Error",
        text: "Please fix all invalid fields before updating the contact.",
        icon: "error",
    });
  }


}

// Countacts count
function updateContactCount() {

var favoriteCount = 0;
    var emergencyCount = 0;

for (var i = 0; i < contactsList.length; i++) {
        if (contactsList[i].isFavorite) {
            favoriteCount++;
        }
        if (contactsList[i].isEmergency) {
            emergencyCount++;
        }
    }



  document.getElementById("totalContactsNumber").textContent = contactsList.length;
  document.getElementById("ManageAndOrganize").textContent = `Manage and organize your `  + contactsList.length +  ` contacts`;
document.getElementById("favoriteContactsNumber").textContent = favoriteCount;
document.getElementById("emergencyContactsNumber").textContent = emergencyCount;

}

// Validation for all inputs
function validation(element){

var regex = {
contactName: /^[A-Z]\w+(?:[\s.'-][A-Za-z]+)*$/,
contactPhone: /^01[0125][0-9]{8}$/,
contactEmail:/^(?!.*\.\.)[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(org|com|[A-Za-z]{2,3})$/,
contactAddress: /^[a-zA-Z0-9\s\-\.,]+$/,
// contactGroup: /^(School|Friends|Family|Other|Work)$/i,
contactNotes: /^.{0,300}$/,
}

const errorMsg = document.getElementById(element.id + "Error");

if (regex[element.id].test(element.value)== true){

    element.classList.add("is-valid");
        element.classList.remove("is-invalid");
       if (errorMsg) errorMsg.classList.add("d-none");
}else
{
        element.classList.remove("is-valid");
    element.classList.add("is-invalid");
   if (errorMsg) errorMsg.classList.remove("d-none");
}


}


function toggleFavorite(index) {
    contactsList[index].isFavorite = !contactsList[index].isFavorite;
    localStorage.setItem("contacts", JSON.stringify(contactsList));
    display();
    displayFavorites();
    displayEmergency()
    updateContactCount()

}

function toggleEmergency(index) {
    contactsList[index].isEmergency = !contactsList[index].isEmergency;
    localStorage.setItem("contacts", JSON.stringify(contactsList));
    display();
    displayFavorites();
    displayEmergency()
    updateContactCount()
}



function displayFavorites() {
    var favoritesDisplay = '';
    var favoriteCount = 0;

    for (var i = 0; i < contactsList.length; i++) {
        var contact = contactsList[i];

        if (contact.isFavorite) {
            favoriteCount++;

           const names = contact.fullName.split(' ');
            let initials = '';
            if (names.length > 0) {
              initials += names[0].charAt(0).toUpperCase();
              if (names.length > 1) {
                initials += names[names.length - 1].charAt(0).toUpperCase();
              }
            } else {
              initials = 'OO'; // Default if name is empty
            } 

            favoritesDisplay += `
                <div class="d-flex align-items-center gap-3 p-2 mb-2 bg-gray-50 rounded-3 hover-bg-aside-fav transition-all cursor-pointer">
                    <div class="">
                        <div class="w40 h40 f14 rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm bg-linear-redtored">
                             <img src="${contact.Img}" 
                            onerror="this.outerHTML='<div class=\'w40 h40 f14 rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm bg-linear-redtored\'>${initials}</div>'"
                            class="w-100 h-100 object-fit-cover rounded-3"/>
                        </div>
                    </div>
                    <div class="flex-1 min-width-0 text-start">
                        <h4 class="fw-medium text-gray-900 f14 text-truncate mb-0">
                            ${contact.fullName}
                        </h4>
                        <p class="f12 text-gray-500 text-truncate mb-0">
                            ${contact.phoneNum}
                        </p>
                    </div>
                    <a
                        href="tel:${contact.phoneNum}"
                        class="w32 h32 bg-emerald-100 text-emerald-600 rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                        title="Call ${contact.fullName}"
                    >
                        <i class="fa-solid fa-phone f12 text-emerald-600"></i>
                    </a>
                </div>
            `;
        }
    }

    if (favoriteCount === 0) {
        // Show empty state if no favorites are found
        favoritesDisplay = `
            <div class="text-center py32">
                <p class="text-gray-400 f14">No favorites yet</p>
            </div>
        `;
    }

    document.getElementById("fDisplay").innerHTML = favoritesDisplay;
}

function displayEmergency() {
    var emergencyDisplay = '';
    var emergencyCount = 0;

    for (var i = 0; i < contactsList.length; i++) {
        var contact = contactsList[i];

        // Check the 'isEmergency' property
        if (contact.isEmergency) {
            emergencyCount++;


            const names = contact.fullName.split(' ');
            let initials = '';
            if (names.length > 0) {
              initials += names[0].charAt(0).toUpperCase();
              if (names.length > 1) {
                initials += names[names.length - 1].charAt(0).toUpperCase();
              }
            } else {
              initials = 'OO'; // Default if name is empty
            }

            emergencyDisplay += `
                <div class="d-flex align-items-center gap-3 p-2 mb-2 bg-gray-50 rounded-3 hover-bg-aside-fav transition-all cursor-pointer">
                    <div class="">
                        <div class="w40 h40 f14 rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm bg-linear-redtored">
                             <img src="${contact.Img}" 
                             onerror="this.outerHTML='<div class=\'w40 h40 f14 rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold shadow-sm bg-linear-redtored\'>${initials}</div>'"
                             class="w-100 h-100 object-fit-cover rounded-3"/>
                        </div>
                    </div>
                    <div class="flex-1 min-width-0 text-start">
                        <h4 class="fw-medium text-gray-900 f14 text-truncate mb-0">
                            ${contact.fullName}
                        </h4>
                        <p class="f12 text-gray-500 text-truncate mb-0">
                            ${contact.phoneNum}
                        </p>
                    </div>
                    <a
                        href="tel:${contact.phoneNum}"
                        class="w32 h32 bg-emerald-100 text-emerald-600 rounded-3 transition-all d-flex align-items-center justify-content-center cursor-pointer"
                        title="Call ${contact.fullName}"
                    >
                        <i class="fa-solid fa-phone f12 text-emerald-600"></i>
                    </a>
                </div>
            `;
        }
    }

    if (emergencyCount === 0) {

        emergencyDisplay = `
            <div class="text-center py32">
                <p class="text-gray-400 f14">No emergency contacts yet</p>
            </div>
        `;
    }

    document.getElementById("eDisplay").innerHTML = emergencyDisplay;
}