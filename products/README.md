# How to Add Your Own Products 🛍️

Welcome to the SuperShop product manager! Adding your own products is incredibly easy and requires **zero coding knowledge**.

## Step 1: Add Your Images
1. Copy your product images (like `.jpg`, `.png`, or `.webp`) into the `products/images/` folder.
2. For example, you might add a file named `my-shirt.jpg`.

## Step 2: Edit the Products File
1. Open the file `products/my-products.js` in any text editor (Notepad, VS Code, etc.).
2. You will see a list of products that looks like this:
   ```javascript
   {
     id: 'p1',
     name: 'My Awesome Shirt',
     category: 'Clothing',
     price: 999,
     originalPrice: 1499,
     image: 'products/images/my-shirt.jpg', // <-- Put your image name here!
     description: 'A very comfortable cotton shirt.',
     stock: 50,
     rating: 4.5,
     reviews: 12
   }
   ```
3. Simply copy one of the blocks, paste it below, and change the text! 

## Step 3: Refresh Your Website
That's it! Just save the file and refresh your website. Your new products will instantly appear in the store.

---
*Tip: If you ever mess up the file, just look at the formatting of the existing products and make sure you haven't accidentally deleted a comma `,` or a bracket `}`.*
