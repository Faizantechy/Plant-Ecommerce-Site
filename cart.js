const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

console.log("Hey There!'")
let  items=""

cartItems.map((val, index) => {
    const imageUrl = val.default_image
      ? val.default_image.medium_url
      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAA4GljyYrJDVf_LiziAbbvnvtaZg6pGejtw&s";

    const plantName = val.common_name || "Unknown Plant";

    items += `<tr class="pb-4 border-b border-gray-line">
      <td class="px-1 py-4" colspan="4">
        <div class="flex items-center w-full flex-col sm:flex-row text-center sm:text-left">
          <img  class="h-[300px] w-[300px]  md:h-24 md:w-24 sm:mr-8 mb-4 sm:mb-0" src="${imageUrl}" alt="${plantName}" />
          <p class="text-sm md:text-base md:font-semibold product-name">${plantName}</p>
        </div>
      </td>
    </tr>`
  });

  document.getElementById("cart-items").innerHTML = items;