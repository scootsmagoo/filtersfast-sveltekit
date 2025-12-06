import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

export interface CartItem {
	id: number;
	name: string;
	brand: string;
	sku: string;
	price: number;
	image: string;
	quantity: number;
}

interface CartState {
	items: CartItem[];
	total: number;
	itemCount: number;
}

// Create writable store for cart items
function createCartStore() {
	const { subscribe, set, update } = writable<CartItem[]>([]);

	return {
		subscribe,
		// Add item to cart
		addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
			update((items) => {
				const existingItem = items.find((i) => i.id === item.id);
				const quantityToAdd = item.quantity || 1;

				if (existingItem) {
					return items.map((i) =>
						i.id === item.id ? { ...i, quantity: i.quantity + quantityToAdd } : i
					);
				} else {
					return [...items, { ...item, quantity: quantityToAdd }];
				}
			});
		},
		// Remove item from cart
		removeItem: (id: number) => {
			update((items) => items.filter((item) => item.id !== id));
		},
		// Update item quantity
		updateQuantity: (id: number, quantity: number) => {
			update((items) => {
				if (quantity <= 0) {
					return items.filter((item) => item.id !== id);
				}
				return items.map((item) => (item.id === id ? { ...item, quantity } : item));
			});
		},
		// Clear cart
		clearCart: () => {
			set([]);
		},
		// Load cart from localStorage
		loadCart: (items: CartItem[]) => {
			set(items);
		},
	};
}

export const cart = createCartStore();

// Derived stores for computed values
export const cartTotal = derived(cart, ($cart) => {
	return $cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

export const cartItemCount = derived(cart, ($cart) => {
	return $cart.reduce((sum, item) => sum + item.quantity, 0);
});

// Persist cart to localStorage
if (browser) {
	let initialized = false;
	
	cart.subscribe((items) => {
		if (initialized) {
			localStorage.setItem('filtersfast-cart', JSON.stringify(items));
		}
	});

	// Load cart on initialization
	const savedCart = localStorage.getItem('filtersfast-cart');
	if (savedCart) {
		try {
			const items = JSON.parse(savedCart);
			cart.loadCart(items);
		} catch (error) {
			console.error('Error loading cart from localStorage:', error);
		}
	}
	
	initialized = true;
}

