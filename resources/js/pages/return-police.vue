<template>
    <div class="container return-policy-container mb-4 mt-2">
      <h1 class=" mb-4">Return Policy</h1>
      <div class="content">
        <p>
          Welcome to Mr. Furniture's Return Policy. We value your satisfaction and strive to ensure you have a positive experience with our products.
        </p>

        <h2>1. Returns</h2>
        <p>
          You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it. Your item must be in the original packaging.
        </p>

        <h2>2. Refunds</h2>
        <p>
          Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item. If your return is approved, we will initiate a refund to your original method of payment.
        </p>

        <h2>3. Shipping</h2>
        <p>
          You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
        </p>

        <h2>4. Contact Us</h2>
        <p>
          If you have any questions on how to return your item to us, contact us at <a href="mailto:returns@mrfurniture.com">returns@mrfurniture.com</a>.
        </p>
      </div>
    </div>
  </template>

  <script>
  export default {
    name: 'ReturnPolicy'
  };
  </script>

  <style scoped>
  .return-policy-container {

    padding: 30px;
    background-color: #ffffff;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .content {
    font-size: 17px;
    line-height: 1.8;
    color: #555555;
    background: #f9f9f9;
    padding: 20px;
    border-radius: 8px;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  h1 {
    color: #812337;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-weight: bold;
  }

  h2 {
    margin-top: 25px;
    color: #333;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-weight: bold;
    border-bottom: 2px solid #812337;
    padding-bottom: 5px;
  }

  p {
    margin-bottom: 15px;
  }

  a {
    color: #812337;
    text-decoration: none;
    font-weight: bold;
  }

  a:hover {
    text-decoration: underline;
  }

  .text-center {
    text-align: center;
  }

  .mb-4 {
    margin-bottom: 1.5rem;
  }

  .my-4 {
    margin: 1.5rem 0;
  }
  </style>
