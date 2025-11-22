const searchReq =
  "https://perenual.com/api/species-list?key=sk-LG6D6847a8e16e27c10932&q=rose";
const randomReq =
  "https://perenual.com/api/species-list?key=sk-LG6D6847a8e16e27c10932&random=true&size=10";

const popularProductsContainer = document.querySelector(
  ".popular-products-cards"
);

const showMore = document.querySelector(".show-more-btn");

let clutter = "";
let returnedResults = [];

let cartElements = [];

const getImages = async (lastIndex = 6) => {
  const response = await fetch(randomReq);
  const results = await response.json();

  returnedResults = [];
  clutter = "";

  console.log(results, "These are the RESULTS THAT GOT RETURNED");

  returnedResults.push(...results.data.slice(0, lastIndex));

  // data.data.slice(0,6).returnedResults.push(data.data, "These are the data results")
  returnedResults.map((val, index) => {
    const imageUrl = val.default_image
      ? val.default_image.medium_url
      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAA4GljyYrJDVf_LiziAbbvnvtaZg6pGejtw&s";

    const plantName = val.common_name || "Unknown Plant";

    clutter += `<div class="p-card relative overflow-hidden w-full p-4 space-y-1 border rounded shadow-md">
        <div class="badges absolute top-0 left-0 right-0 flex items-center justify-between p-2">
          <div class="discount w-[70px] h-[30px] bg-orange-500 text-white flex items-center justify-center text-sm font-bold rounded">
            -20%
          </div>
          <i class="ri-heart-3-line text-2xl cursor-pointer hover:text-red-600"></i>
        </div>
        <img
          src="${imageUrl}"
          alt="${plantName}"
          class="w-[100%]  object-contain rounded-t-xl mt-8"
        />
        <p class="text-sm text-gray-500">Fresh items</p>
        <h2 class="name text-xl font-bold">
          ${plantName}
        </h2>
        <h3 class="price"><span class="text-red-500">$7.29</span>/kg</h3>
        <div class="cart absolute bottom-0 right-0 p-2 bg-green-500 text-white rounded text-xl hover:bg-orange-500 transition-colors duration-200">
<a href="cartItems.html">
  <i class="ri-luggage-cart-line cart-icon active:scale-[1.1]"></i>
</a>
        </div>
      </div>`;
  });

  popularProductsContainer.innerHTML = clutter;
  addToCart();
};

getImages();

showMore.addEventListener("click", () => {
  getImages(Math.floor(Math.random() * 31));
});

const getClickedRes = (item) => {
  cartElements.push(item);
  localStorage.setItem("cartItems", JSON.stringify(cartElements));
  addItemsToCart();
  console.log(cartElements, "These are Cart Elements!");
};

const addToCart = () => {
  let count = 0;
  let cartCount = document.querySelector(".cart-count");

  const cartIcons = document.querySelectorAll(".cart-icon");
  popularProductsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("cart-icon")) {
      e.preventDefault()
      const index = Array.from(cartIcons).indexOf(e.target);
      if ((index >= 0) & (index < returnedResults.length)) {
        count++;
        getClickedRes(returnedResults[index]);
        cartCount.innerHTML = count;
      }
    }
  });
};

// const addToCart = () => {
//   const cartIcons = document.querySelectorAll(".cart-icon");

//   cartIcons.forEach((icon, index) => {
//     icon.addEventListener("click", () => {
//       count++;
//       getClickedRes(returnedResults[index]);
//       cartCount.innerHTML = count;
//     });
//   });
// };

// const addToCart = () => {
//   const cartIcons = document.querySelectorAll(".cart-icon");
//   popularProductsContainer.addEventListener("click", (e) => {
//     const index = Array.from(cartIcons).indexOf(e.target);
//     console.log(index, "This is the iNDEX");
//     if (e.target.matches(".cart-icon")) {
//       const index = Array.from(cartIcons).indexOf(e.target);
//       if (index >= 0 && index < returnedResults.length) {
//         count++;
//         getClickedRes(returnedResults[index]);
//         cartCount.innerHTML = count;
//       }
//     }
//   });
// };

// const addToCart = () => {
//   document.querySelectorAll(".cart-icon").forEach((val) => {
//           getClickedRes(val)

//     val.addEventListener("click", (e) => {
//       returnedResults.length > 0 ? count++ : "";
//       cartCount.innerHTML=count;

//     });

//   });

// };

const addItemsToCart = () => {
  let items = "";

  const cartItems = JSON.parse(localStorage.getItem("cartItems"));
  console.log(cartItems, "cART ITEMS!");

  cartItems.map((val, index) => {
    const imageUrl = val.default_image
      ? val.default_image.medium_url
      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAA4GljyYrJDVf_LiziAbbvnvtaZg6pGejtw&s";

    const plantName = val.common_name || "Unknown Plant";

    items += `<tr class="pb-4 border-b border-gray-line">
      <td class="px-1 py-4" colspan="4">
        <div class="flex items-center flex-col sm:flex-row text-center sm:text-left">
          <img class="h-16 w-16 md:h-24 md:w-24 sm:mr-8 mb-4 sm:mb-0" src="${imageUrl}" alt="${plantName}" />
          <p class="text-sm md:text-base md:font-semibold product-name">${plantName}</p>
        </div>
      </td>
    </tr>`;
  });

  document.getElementById("cart-items").innerHTML = items;
};
