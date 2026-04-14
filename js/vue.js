new Vue({
  el: '#app',
  data() {
    return {
      cartItems: [],
      menuItems: [
        {
          id: 1,
          image: 'https://codehs.com/uploads/121af24f8407ee9ae1dd3dd8cbfc5379',
          name: 'Wagyu Cheeseburger',
          description: 'Juicy wagyu beef with cheddar and truffle aioli',
          price: 44.0,
          quantity: 1
        },
        {
          id: 2,
          image: 'https://codehs.com/uploads/c72f91fed1c4cd40a5a931cb0620cf48',
          name: 'Caesar Salad',
          description: 'Fresh romaine with parmesan and croutons',
          price: 24.0,
          quantity: 1
        },
        {
          id: 3,
          image: 'https://codehs.com/uploads/854a30c9139137da9fd7fc2bdf260659',
          name: 'Lobster Imperial',
          description: 'Lobster with saffron cream and caviar',
          price: 64.0,
          quantity: 1
        },
        {
          id: 4,
          image: 'https://codehs.com/uploads/5b5d0f6a733b3f158d0e1dbf5a1ccbd1',
          name: 'Truffle Fries',
          description: 'Golden fries tossed in truffle oil and parmesan',
          price: 10.0,
          quantity: 1
        },
        {
          id: 5,
          image: 'https://codehs.com/uploads/3f4e7a2c7c8c2b1b2d4e2a9d5a2f7b4e',
          name: 'Chocolate Milkshake',
          description: 'Rich chocolate shake with whipped cream',
          price: 8.0,
          quantity: 1
        }
      ],
      couponCode: '',
      appliedCoupon: null,
      couponMessage: 'Enter a promo code',
      validCoupons: ['SAVE10', 'FREESHIP', 'FREEFOOD']
    };
  },
  computed: {
    itemCount() {
      return this.cartItems.reduce((total, item) => total + item.quantity, 0);
    },
    cartSubtotal() {
      return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    },
    discountAmount() {
      if (this.appliedCoupon === 'SAVE10') {
        return Math.min(this.cartSubtotal * 0.1, 50);
      }
      if (this.appliedCoupon === 'FREEFOOD') {
        return 20;
      }
      return 0;
    },
    deliveryFee() {
      return this.appliedCoupon === 'FREESHIP' ? 0 : 4.99;
    },
    total() {
      return Math.max(this.cartSubtotal - this.discountAmount + this.deliveryFee, 0);
    }
  },
  methods: {
    updateQuantity(item, change) {
      const nextQuantity = item.quantity + change;
      if (nextQuantity < 1) {
        return;
      }
      item.quantity = nextQuantity;
    },
    removeItem(index) {
      this.cartItems.splice(index, 1);
      if (this.cartItems.length === 0) {
        this.couponMessage = 'Your cart is empty';
      }
    },
    addToCart(menu) {
      const quantity = Math.max(1, Number(menu.quantity) || 1);
      const existing = this.cartItems.find(item => item.id === menu.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        this.cartItems.push({
          id: menu.id,
          image: menu.image,
          name: menu.name,
          description: menu.description,
          quantity,
          price: menu.price
        });
      }
      menu.quantity = 1;
      this.couponMessage = 'Added to cart!';
    },
    applyCoupon() {
      const code = this.couponCode.trim().toUpperCase();
      if (!code) {
        this.couponMessage = 'Please enter a coupon code';
        this.appliedCoupon = null;
        return;
      }
      if (this.validCoupons.includes(code)) {
        this.appliedCoupon = code;
        this.couponMessage = 'Coupon applied!';
      } else {
        this.appliedCoupon = null;
        this.couponMessage = 'Invalid code';
      }
    }
  }
});
