<script lang="ts">
	import { cart, cartTotal } from '$lib/stores/cart';
	import { goto } from '$app/navigation';

	let shippingInfo = $state({
		name: '',
		email: '',
		address: '',
		city: '',
		state: '',
		zip: ''
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		// In a real app, this would process the order
		alert('Order placed! (This is a demo)');
		goto('/');
		cart.clearCart();
	}
</script>

<svelte:head>
	<title>Checkout - FiltersFast</title>
</svelte:head>

<div class="container-custom py-8">
	<h1 class="text-3xl font-bold mb-8">Checkout</h1>

	{#if $cart.length === 0}
		<div class="text-center py-16">
			<p class="text-xl mb-4">Your cart is empty</p>
			<a
				href="/products"
				class="inline-block bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-3 rounded-lg font-semibold transition-colors"
			>
				Continue Shopping
			</a>
		</div>
	{:else}
		<form onsubmit={handleSubmit} class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			<!-- Shipping Form -->
			<div class="lg:col-span-2 space-y-6">
				<div class="bg-white border border-brand-gray-200 rounded-lg p-6">
					<h2 class="text-xl font-bold mb-6">Shipping Information</h2>

					<div class="space-y-4">
						<div>
							<label for="name" class="block text-sm font-medium mb-2">Full Name</label>
							<input
								type="text"
								id="name"
								bind:value={shippingInfo.name}
								required
								class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
							/>
						</div>

						<div>
							<label for="email" class="block text-sm font-medium mb-2">Email</label>
							<input
								type="email"
								id="email"
								bind:value={shippingInfo.email}
								required
								class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
							/>
						</div>

						<div>
							<label for="address" class="block text-sm font-medium mb-2">Address</label>
							<input
								type="text"
								id="address"
								bind:value={shippingInfo.address}
								required
								class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
							/>
						</div>

						<div class="grid grid-cols-2 gap-4">
							<div>
								<label for="city" class="block text-sm font-medium mb-2">City</label>
								<input
									type="text"
									id="city"
									bind:value={shippingInfo.city}
									required
									class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
								/>
							</div>
							<div>
								<label for="state" class="block text-sm font-medium mb-2">State</label>
								<input
									type="text"
									id="state"
									bind:value={shippingInfo.state}
									required
									class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
								/>
							</div>
						</div>

						<div>
							<label for="zip" class="block text-sm font-medium mb-2">ZIP Code</label>
							<input
								type="text"
								id="zip"
								bind:value={shippingInfo.zip}
								required
								class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
							/>
						</div>
					</div>
				</div>
			</div>

			<!-- Order Summary -->
			<div class="lg:col-span-1">
				<div class="bg-white border border-brand-gray-200 rounded-lg p-6 sticky top-24">
					<h2 class="text-xl font-bold mb-6">Order Summary</h2>

					<div class="space-y-2 mb-6">
						{#each $cart as item}
							<div class="flex justify-between text-sm">
								<span class="text-brand-gray-600">{item.name} x {item.quantity}</span>
								<span>${(item.price * item.quantity).toFixed(2)}</span>
							</div>
						{/each}
					</div>

					<div class="border-t border-brand-gray-200 pt-4 space-y-2 mb-6">
						<div class="flex justify-between">
							<span class="text-brand-gray-600">Subtotal</span>
							<span>${$cartTotal.toFixed(2)}</span>
						</div>
						<div class="flex justify-between">
							<span class="text-brand-gray-600">Shipping</span>
							<span>{$cartTotal >= 99 ? 'Free' : '$9.99'}</span>
						</div>
						<div class="flex justify-between text-lg font-bold pt-2 border-t border-brand-gray-200">
							<span>Total</span>
							<span class="text-brand-orange">
								${($cartTotal + ($cartTotal >= 99 ? 0 : 9.99)).toFixed(2)}
							</span>
						</div>
					</div>

					<button
						type="submit"
						class="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3 rounded-lg font-semibold transition-colors"
					>
						Place Order
					</button>
				</div>
			</div>
		</form>
	{/if}
</div>

