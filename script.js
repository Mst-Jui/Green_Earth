
//  1
const loadCategories= async()=>{
  const url = "https://openapi.programming-hero.com/api/categories";
  const res = await fetch(url)
  const data = await res.json()
  displayCategories(data.categories)
}

// 2
const displayCategories=(categories)=>{
  const categoriesContainer = document.getElementById("categories-container");
  categoriesContainer.innerHTML = "";
  categories.forEach((category)=>{
  const btnDiv = document.createElement("div");
  btnDiv.innerHTML = `
  <button id="btn-id-${category.id}"
   onclick="selectCategories(${category.id})"
    class="btn btn-outline w-full text-gray-500 font-medium">${category.category_name}</button>
  `    
    categoriesContainer.append(btnDiv)
  })

}

// 3
const loadTrees=async()=>{
  loadingSpinner(true);
  removeActive()
   const allBtn = document.getElementById("all-trees-btn");
  allBtn.classList.add("btn-primary");
    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await res.json()
    displayTrees(data.plants);
}

// 4 + 8
const displayTrees=(trees)=>{
   const treesContainer = document.getElementById("trees-container");
   treesContainer.innerHTML = "";
   loadingSpinner(false);
   trees.forEach((tree)=>{
    const card = document.createElement("div");
    card.innerHTML = `
        <div class= "card bg-white shadow-sm border-b-2 ${tree.price>500? "border-red-500" : "border-green-500"}">
                        <figure>
                         <img
                          src="${tree.image}"
                          alt="${tree.name}"
                          title="${tree.name}"
                          class="h-48 w-full object-cover cursor-pointer"
                          onclick="openTreeModal(${tree.id})" 
                          
                          class="h-48 w-full object-cover"/>
                        </figure>
                       <div class="card-body">
                         <h2 class="card-title cursor-pointer hover:text-[#00D390]" onclick="openTreeModal(${tree.id})">${tree.name}</h2>
                       <p class="line-clamp-2">${tree.description}</p>
                       <div class="badge badge-outline badge-success">${tree.category}</div>
                       <div class="flex justify-between items-center gap-1">
                        <h2 class="font-bold text-xl ${tree.price>500? "text-red-500" : "text-[#00D390]"}">${tree.price}</h2>
                        <button
                        onclick="addToCart(${tree.id}, '${tree.name}', ${tree.price})"
                         class="btn btn-primary">Cart</button>
                        </div>
                        </div>
                         </div>
    `
    treesContainer.append(card);
   })
}


// 5
const loadingSpinner=(status)=>{
  if(status == true){
    document.getElementById("loading-spinner").classList.remove("hidden");
    document.getElementById("trees-container").classList.add("hidden");
  }
  else{
     document.getElementById("loading-spinner").classList.add("hidden");
     document.getElementById("trees-container").classList.remove("hidden");
  }
}


// 6
const removeActive=()=>{
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach(btn => btn.classList.remove("btn-primary"));
  
}

// 7
const selectCategories = async(id)=>{
  loadingSpinner(true);
  const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`);
  const data = await res.json();
  removeActive();
  const clickBtn = document.getElementById(`btn-id-${id}`);
  clickBtn.classList.add("btn-primary")
  displayTrees(data.plants);
}

// 8 displayTrees

// modal 

// 9

const treeDetailsModal = document.getElementById("tree_details_modal");
const openTreeModal = async(treeId)=>{
  const url = (`https://openapi.programming-hero.com/api/plant/${treeId}`)
  const res = await fetch(url);
    const data = await res.json();
    displayTreeDetailsModal(data.plants);
  treeDetailsModal.showModal()
}

// 10
const displayTreeDetailsModal=(data)=>{
  
  treeDetailsModal.innerHTML = `
   
   <div class="modal-box">
    

                <!-- Modal Header with Close Button -->
                <div class="flex justify-between items-start mb-4">
                    <h3 class="font-bold text-2xl text-green-700" id="modalTitle">${data.name}</h3>
                    <button class="btn btn-sm btn-circle btn-ghost"
                        onclick="document.getElementById('tree_details_modal').close()">✕</button>
                </div>

                <!-- Modal Content -->
                <div class=" gap-6">
                    <!-- Plant Image -->
                    <img id="modalImage" src="${data.image}" alt="plant" class="w-full !h-[250px] object-cover rounded-lg mb-12">

                    <!-- Plant Details -->
                    <div class="">
                        <p class="text-sm text-gray-500 mb-2">
                            <span class="font-bold">Category:</span>
                            <span id="modalCategory" class="badge badge-primary">${data.category}</span>
                        </p>
                        <p class="text-sm text-gray-600 mb-4">
                            <span id="modalDescription">${data.description}</span>
                        </p>
                        <div class="flex items-baseline gap-2 mb-6">
                            <span class="text-3xl font-bold text-green-600">$<span id="modalPrice">${data.price}</span></span>
                        </div>
                    </div>
                </div>
     
    <div class="modal-action">
      <form method="dialog">
        <!-- if there is a button in form, it will close the modal -->
        <button class="btn">Close</button>
      </form>
    </div>
  </div>
  
  `;
}

// 11
let cart = [];
const addToCart=(id, name, price)=>{
  // console.log(id, name, price);
  const existingItem = cart.find(item=> item.id === id)
  if(existingItem){
    existingItem.quantity +=1;
  }
  else{
    cart.push({
    id,
    name,
    price,
    quantity: 1,
  })
  }
  updateCart()
}
 const totalPrice = document.getElementById("totalPrice");

const updateCart=()=>{
  const cartContainer = document.getElementById("cart-container");
   cartContainer.innerHTML = "";

   if(cart.length ===0){
    emptyCartMessage.classList.remove("hidden");
    totalPrice.textContent = `$${0}`
    return;
   }
    emptyCartMessage.classList.add("hidden");

  //  console.log(cart);
  let total = 0;
  cart.forEach((item)=>{
    total += item.price * item.quantity;
    const cartItem = document.createElement("div");
    cartItem.innerHTML = `
       <div class="card card-body bg-slate-100 font-semibold">
                   <div class="flex justify-between items-center">
                     <div>
                       <h2>${item.name}</h2>
                       <p>$${item.price} × ${item.quantity}</p>
                     </div>
                    <button onclick="removeFromCart(${item.id})" class="btn btn-ghost">×</button>
                   </div>
                   <p class="text-right text-xl font-semibold">${item.price * item.quantity}</p>
                </div>
    ` 
    cartContainer.append(cartItem);
  })
   totalPrice.innerText = `$${total}`;
}

// 12 remove
const removeFromCart=(treeId)=>{
  // console.log(treeId);
  const updateCartElement = cart.filter(item=> item.id != treeId)
  cart = updateCartElement;
  updateCart()
}

// 13 empty cart message 

const emptyCartMessage = document.getElementById("empty-cart-message");


loadCategories()
loadTrees()





