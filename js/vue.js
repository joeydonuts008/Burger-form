new Vue({
  el: '#app',
  data() {
    return {
      cartItems: [
        {
          id: 1,
          image: 'https://codehs.com/uploads/121af24f8407ee9ae1dd3dd8cbfc5379',
          name: 'Wagyu Cheeseburger',
          description: 'Truffle aioli, cheddar, brioche bun',
          quantity: 1,
          price: 44.0
        },
        {
          id: 2,
          image: 'https://codehs.com/uploads/c72f91fed1c4cd40a5a931cb0620cf48',
          name: 'Caesar Salad',
          description: 'Parmesan, croutons, house dressing',
          quantity: 1,
          price: 24.0
        },
        {
          id: 3,
          image: 'https://codehs.com/uploads/854a30c9139137da9fd7fc2bdf260659',
          name: 'Lobster Imperial',
          description: 'Caviar, saffron, champagne cream',
          quantity: 1,
          price: 64.0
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
