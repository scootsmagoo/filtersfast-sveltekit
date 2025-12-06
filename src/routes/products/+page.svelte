<script lang="ts">
	import { cart } from '$lib/stores/cart';
	import { ShoppingCart } from 'lucide-svelte';
	import { page } from '$app/stores';

	// Mock product data
	const products = [
		{
			id: 1,
			name: 'Refrigerator Water Filter',
			brand: 'FiltersFast',
			sku: 'FF-001',
			price: 24.99,
			image: '📦',
			description: 'High-quality replacement filter for most refrigerator models'
		},
		{
			id: 2,
			name: 'HVAC Air Filter 16x20x1',
			brand: 'FiltersFast',
			sku: 'FF-002',
			price: 12.99,
			image: '📦',
			description: 'MERV 11 rated air filter for improved indoor air quality'
		},
		{
			id: 3,
			name: 'Pool Filter Cartridge',
			brand: 'FiltersFast',
			sku: 'FF-003',
			price: 34.99,
			image: '📦',
			description: 'Durable pool filter cartridge for crystal clear water'
		},
		{
			id: 4,
			name: 'Under Sink Water Filter',
			brand: 'FiltersFast',
			sku: 'FF-004',
			price: 49.99,
			image: '📦',
			description: 'Advanced filtration system for clean drinking water'
		}
	];

	function addToCart(product: typeof products[0]) {
		cart.addItem({
			id: product.id,
			name: product.name,
			brand: product.brand,
			sku: product.sku,
			price: product.price,
			image: product.image
		});
	}
</script>

<svelte:head>
	<title>Products - FiltersFast</title>
</svelte:head>

<div class="container-custom py-8">
	<h1 class="text-3xl font-bold mb-8">Our Products</h1>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
		{#each products as product}
			<div class="bg-white border border-brand-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
				<!-- Product Image -->
				<div class="w-full h-48 bg-brand-gray-100 flex items-center justify-center text-6xl">
					{product.image}
				</div>

				<!-- Product Info -->
				<div class="p-6">
					<h3 class="font-semibold text-lg mb-2">{product.name}</h3>
					<p class="text-brand-gray-600 text-sm mb-2">{product.brand}</p>
					<p class="text-brand-gray-500 text-xs mb-4">SKU: {product.sku}</p>
					<p class="text-brand-orange font-bold text-xl mb-4">${product.price.toFixed(2)}</p>
					<p class="text-brand-gray-600 text-sm mb-4">{product.description}</p>

					<button
						type="button"
						onclick={() => addToCart(product)}
						class="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
					>
						<ShoppingCart class="w-4 h-4" />
						Add to Cart
					</button>
				</div>
			</div>
		{/each}
	</div>
</div>

