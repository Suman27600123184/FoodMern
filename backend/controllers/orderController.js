// 


//
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

const placeOrder = async (req, res) => {

try {

```
if (!req.userId) {
  return res.json({
    success: false,
    message: "User not authenticated",
  });
}

const newOrder = new orderModel({
  userId: req.userId,
  items: req.body.items,
  amount: req.body.amount,
  address: req.body.address,
  payment: true,
  status: "Food Processing"
});

await newOrder.save();

await userModel.findByIdAndUpdate(req.userId, {
  cartData: {},
});

res.json({
  success: true,
  message: "Order placed successfully",
});
```

} catch (error) {
console.log(error);
res.json({
success: false,
message: error.message,
});
}
};

const verifyOrder = async (req, res) => {
res.json({
success: true,
message: "Stripe disabled",
});
};

const userOrders = async (req, res) => {
try {

```
if (!req.userId) {
  return res.json({
    success: false,
    message: "Not Authorized"
  });
}

const orders = await orderModel.find({
  userId: req.userId
});

res.json({
  success: true,
  data: orders
});
```

} catch (error) {
console.log(error);
res.json({
success: false,
message: error.message
});
}
};

const listOrders = async (req, res) => {
try {
const orders = await orderModel.find({});
res.json({
success: true,
data: orders
});
} catch (error) {
console.log(error);
res.json({
success: false,
message: "Error"
});
}
};

const updateStatus = async (req, res) => {
try {
await orderModel.findByIdAndUpdate(
req.body.orderId,
{ status: req.body.status }
);

```
res.json({
  success: true,
  message: "Status Updated"
});
```

} catch (error) {
console.log(error);
res.json({
success: false,
message: "Error"
});
}
};

const removeOrder = async (req, res) => {
try {

```
const { orderId } = req.body;

const order = await orderModel.findById(orderId);

if (!order) {
  return res.json({
    success: false,
    message: "Order not found"
  });
}

await orderModel.findByIdAndDelete(orderId);

res.json({
  success: true,
  message: "Order Removed"
});
```

} catch (error) {
console.log(error);
res.json({
success: false,
message: "Error"
});
}
};

export {
placeOrder,
verifyOrder,
userOrders,
listOrders,
updateStatus,
removeOrder
};
