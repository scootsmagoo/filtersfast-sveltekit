<script lang="ts">
	import { cart, cartTotal } from '$lib/stores/cart';
	import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-svelte';
	import { goto } from '$app/navigation';

	function updateQuantity(itemId: number, newQuantity: number) {
		if (newQuantity <= 0) {
			cart.removeItem(itemId);
		} else {
			cart.updateQuantity(itemId, newQuantity);
		}
	}

	function removeItem(itemId: number) {
		cart.removeItem(itemId);
	}

	function proceedToCheckout() {
		if ($cart.length > 0) {
			goto('/checkout');
		}
	}
</script>

<svelte:head>
	<title>Shopping Cart - FiltersFast</title>
</svelte:head>

<div class="container-custom py-8">
	<h1 class="text-3xl font-bold mb-8">Shopping Cart</h1>

	{#if $cart.length === 0}
		<!-- Empty Cart -->
		<div class="text-center py-16">
			<ShoppingBag class="w-24 h-24 mx-auto text-brand-gray-300 mb-4" />
			<h2 class="text-2xl font-semibold mb-2">Your cart is empty</h2>
			<p class="text-brand-gray-600 mb-6">Start shopping to add items to your cart</p>
			<a
				href="/"
				class="inline-block bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-3 rounded-lg font-semibold transition-colors"
			>
				Continue Shopping
			</a>
		</div>
	{:else}
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			<!-- Cart Items -->
			<div class="lg:col-span-2 space-y-4">
				{#each $cart as item (item.id)}
					<div class="bg-white border border-brand-gray-200 rounded-lg p-6">
						<div class="flex gap-4">
							<!-- Product Image -->
							<div class="w-24 h-24 bg-brand-gray-100 rounded-lg flex items-center justify-center">
								<span class="text-4xl">📦</span>
							</div>

							<!-- Product Info -->
							<div class="flex-1">
								<h3 class="font-semibold text-lg mb-1">{item.name}</h3>
								<p class="text-brand-gray-600 text-sm mb-2">{item.brand} - SKU: {item.sku}</p>
								<p class="text-brand-orange font-bold text-lg">${item.price.toFixed(2)}</p>

								<!-- Quantity Controls -->
								<div class="flex items-center gap-4 mt-4">
									<div class="flex items-center gap-2 border border-brand-gray-300 rounded">
										<button
											type="button"
											onclick={() => updateQuantity(item.id, item.quantity - 1)}
											class="p-2 hover:bg-brand-gray-100"
											aria-label="Decrease quantity"
										>
											<Minus class="w-4 h-4" />
										</button>
										<span class="px-4 py-2 font-semibold">{item.quantity}</span>
										<button
											type="button"
											onclick={() => updateQuantity(item.id, item.quantity + 1)}
											class="p-2 hover:bg-brand-gray-100"
											aria-label="Increase quantity"
										>
											<Plus class="w-4 h-4" />
										</button>
									</div>
									<button
										type="button"
										onclick={() => removeItem(item.id)}
										class="text-red-600 hover:text-red-700 flex items-center gap-2"
									>
										<Trash2 class="w-4 h-4" />
										<span>Remove</span>
									</button>
								</div>
							</div>

							<!-- Line Total -->
							<div class="text-right">
								<p class="text-brand-gray-600 text-sm mb-1">Line Total</p>
								<p class="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</p>
							</div>
						</div>
					</div>
				{/each}
			</div>

			<!-- Order Summary -->
			<div class="lg:col-span-1">
				<div class="bg-white border border-brand-gray-200 rounded-lg p-6 sticky top-24">
					<h2 class="text-xl font-bold mb-6">Order Summary</h2>

					<div class="space-y-4 mb-6">
						<div class="flex justify-between">
							<span class="text-brand-gray-600">Subtotal</span>
							<span class="font-semibold">${$cartTotal.toFixed(2)}</span>
						</div>
						<div class="flex justify-between">
							<span class="text-brand-gray-600">Shipping</span>
							<span class="font-semibold">
								{$cartTotal >= 99 ? 'Free' : '$9.99'}
							</span>
						</div>
						<div class="border-t border-brand-gray-200 pt-4 flex justify-between text-lg font-bold">
							<span>Total</span>
							<span class="text-brand-orange">
								${($cartTotal + ($cartTotal >= 99 ? 0 : 9.99)).toFixed(2)}
							</span>
						</div>
					</div>

					{#if $cartTotal < 99}
						<div class="bg-brand-gray-50 border border-brand-gray-200 rounded p-4 mb-6">
							<p class="text-sm text-brand-gray-700">
								Add ${(99 - $cartTotal).toFixed(2)} more for <strong>free shipping</strong>!
							</p>
						</div>
					{/if}

					<button
						type="button"
						onclick={proceedToCheckout}
						class="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3 rounded-lg font-semibold transition-colors"
					>
						Proceed to Checkout
					</button>

					<a
						href="/"
						class="block text-center mt-4 text-brand-blue hover:text-brand-blue-link-hover"
					>
						Continue Shopping
					</a>
				</div>
			</div>
		</div>
	{/if}
</div>

