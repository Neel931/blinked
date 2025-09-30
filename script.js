//  const users = [
//       { name: "Neel", age: 21, image: "https://via.placeholder.com/150" },
//       { name: "Ankit", age: 22, image: "https://via.placeholder.com/150" },
//       { name: "Ravi", age: 23, image: "https://via.placeholder.com/150" }
//     ];

const products = [
  {
    name: "Amul Gold Full Cream Milk",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/628c97e0-5ed4-425d-a667-1d3bfa6f0bde.png",
    time: "8 min",
    price: "₹50",
    quantity: "1 Litre",
  },
  {
    name: "BrAmul taaza Full Cream Milkead",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/5734b087-3ad9-485f-bbe2-52079cd9e35d.png",
    time: "8 min",
    price: "₹30",
    quantity: "400 gm",
  },
  {
    name: "Amul Masti Cup Curd",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e47341cd-d920-4c0a-a9f2-20d663976cd0.png",
    time: "8 min",
    price: "₹50",
    quantity: "1 Litre",
  },
  {
    name: "Amul Shakti Fresh Milk",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/6a8390a6-3b75-4758-a261-908347b9af0f.png",
    time: "8 min",
    price: "₹30",
    quantity: "400 gm",
  },
  {
    name: "Amul Shakti Fresh Milk",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/6a8390a6-3b75-4758-a261-908347b9af0f.png",
    time: "8 min",
    price: "₹50",
    quantity: "1 Litre",
  },
  {
    name: "Amul Salted Butter",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png",
    time: "8 min",
    price: "₹30",
    quantity: "400 gm",
  },

  {
    name: "Brown Rolling Paper Cones - Stash Pro",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e9adf1c2-104e-4a39-a51f-c19a7db68e55.png", 
    time: "8 min",
    price: "₹190",
    quantity: "1 pack",
  },
  {
    name: "Brown Ripper Rolling Paper 32 Leaves",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/500d636d-e59e-4835-a0e5-3d8e7ad26d3b.png", // Replace with actual image URL
    time: "10 min",
    price: "₹120",
    quantity: "1 pack (64 pieces)",
  },
  {
    name: "Perforated Wide Tips Roach - Raw",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/f53cbbd4-0a1f-4878-9de9-600f9549d725.png", // Replace with actual image URL
    time: "11 min",
    price: "₹145",
    quantity: "1 pack (50 pieces)",
  },
  {
    name: "Ultimate Rolling Paper with Filter Tips",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/5364507c-8f4b-4bcf-8663-eaedbc3f9fb6.png", // Replace with actual imag
    time: "12 min",
    price: "₹190",
    quantity: "1 pack (32 pieces)",
  },
  {
    name: "Brown Rolling Paper (King Size) - Stash Pro",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/c5fb82ed-1138-47b4-a335-de08f02ad517.png", // Replace with actual imag
    time: "13 min",
    price: "₹150",
    quantity: "1 unit (32 pieces)",
  },
  {
    name: "Brown Rolling Paper + Roach with Crushing",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/0f8ebd88-7b67-4542-bda1-87f8182d767d.png", // Replace with actual imag
    time: "14 min",
    price: "₹222",
    quantity: "1 pack",
  },
];

const productRow = document.querySelector(".product-row");
productRow.innerHTML = products
  .map(
    (product) => `
                <div class="product-item">
                <div class="product-img">
                    <img width="70%"
                        src="${product.image}"
                        alt="" />
                    <p>
                        <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/eta-icons/15-mins.png"
                            width="15px" alt="" />
                        ${product.time}
                    </p>
                </div>
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p>${product.quantity}</p>
                    <div class="btn-price-outer">
                        <b>${product.price}</b>
                        <button>Add</button>
                    </div>
                </div>
                </div>
`
  )
  .join("");
