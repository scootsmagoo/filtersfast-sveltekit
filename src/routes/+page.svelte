<script lang="ts">
	import { goto } from '$app/navigation';
	import { Check } from 'lucide-svelte';
</script>

<svelte:head>
	<title>FiltersFast - America's Top Online Filtration Retailer</title>
	<meta
		name="description"
		content="Huge Selection. Unbeatable Quality. 365-Day Returns. Shop refrigerator water filters, air filters, pool filters, and more from trusted brands."
	/>
</svelte:head>

<div class="flex flex-col">
	<!-- Hero Section -->
	<section class="relative bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white overflow-hidden">
		<div class="container-custom py-16 md:py-24 relative z-10">
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
				<!-- Left Content -->
				<div class="space-y-6">
					<div class="inline-block bg-brand-orange px-4 py-2 rounded-full text-sm font-semibold">
						⭐ Over 62,000 5-Star Reviews
					</div>

					<h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
						Trusted Replacement Filters from America's Top Online Filtration Retailer
					</h1>

					<p class="text-xl md:text-2xl text-blue-100">
						Huge Selection. Unbeatable Quality. 365-Day Returns.
					</p>

					<div class="flex flex-col sm:flex-row gap-4">
						<button
							onclick={() => goto('/refrigerator-filters')}
							class="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-3 rounded-lg font-semibold transition-colors"
						>
							Shop Refrigerator Filters
						</button>
						<button
							onclick={() => goto('/air-filters')}
							class="border-2 border-white text-white hover:bg-white hover:text-brand-blue px-8 py-3 rounded-lg font-semibold transition-colors"
						>
							Shop Air Filters
						</button>
					</div>

					<div class="flex items-center gap-8 pt-4">
						<div class="flex items-center gap-2">
							<Check class="w-6 h-6 text-green-400" />
							<span class="text-sm">Free Shipping $99+</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-6 h-6 text-green-400" />
							<span class="text-sm">365-Day Returns</span>
						</div>
					</div>
				</div>

				<!-- Right Content - Stats -->
				<div class="relative">
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-4">
							<div class="bg-white/10 backdrop-blur-sm rounded-lg p-6">
								<div class="text-brand-orange text-3xl font-bold mb-2">2M+</div>
								<div class="text-sm">Happy Customers</div>
							</div>
							<div class="bg-white/10 backdrop-blur-sm rounded-lg p-6">
								<div class="text-brand-orange text-3xl font-bold mb-2">5K+</div>
								<div class="text-sm">Products Available</div>
							</div>
						</div>
						<div class="space-y-4 mt-8">
							<div class="bg-white/10 backdrop-blur-sm rounded-lg p-6">
								<div class="text-brand-orange text-3xl font-bold mb-2">24/7</div>
								<div class="text-sm">Customer Support</div>
							</div>
							<div class="bg-white/10 backdrop-blur-sm rounded-lg p-6">
								<div class="text-brand-orange text-3xl font-bold mb-2">Fast</div>
								<div class="text-sm">Shipping</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Featured Categories -->
	<section class="container-custom py-16">
		<h2 class="text-3xl font-bold text-center mb-12">Shop by Category</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
			<a
				href="/refrigerator-filters"
				class="bg-white border-2 border-brand-gray-200 rounded-lg p-6 hover:border-brand-orange hover:shadow-lg transition-all"
			>
				<div class="text-4xl mb-4">🧊</div>
				<h3 class="text-xl font-semibold mb-2">Refrigerator Filters</h3>
				<p class="text-brand-gray-600 text-sm">Find the perfect filter for your fridge</p>
			</a>
			<a
				href="/air-filters"
				class="bg-white border-2 border-brand-gray-200 rounded-lg p-6 hover:border-brand-orange hover:shadow-lg transition-all"
			>
				<div class="text-4xl mb-4">💨</div>
				<h3 class="text-xl font-semibold mb-2">Air Filters</h3>
				<p class="text-brand-gray-600 text-sm">HVAC and home air filtration</p>
			</a>
			<a
				href="/water-filters"
				class="bg-white border-2 border-brand-gray-200 rounded-lg p-6 hover:border-brand-orange hover:shadow-lg transition-all"
			>
				<div class="text-4xl mb-4">💧</div>
				<h3 class="text-xl font-semibold mb-2">Water Filters</h3>
				<p class="text-brand-gray-600 text-sm">Clean, filtered water for your home</p>
			</a>
			<a
				href="/pool-filters"
				class="bg-white border-2 border-brand-gray-200 rounded-lg p-6 hover:border-brand-orange hover:shadow-lg transition-all"
			>
				<div class="text-4xl mb-4">🏊</div>
				<h3 class="text-xl font-semibold mb-2">Pool Filters</h3>
				<p class="text-brand-gray-600 text-sm">Keep your pool crystal clear</p>
			</a>
		</div>
	</section>

	<!-- Trust Indicators -->
	<section class="bg-brand-gray-50 py-12">
		<div class="container-custom">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
				<div>
					<div class="text-4xl mb-4">🚚</div>
					<h3 class="text-xl font-semibold mb-2">Free Shipping</h3>
					<p class="text-brand-gray-600">On orders $99+</p>
				</div>
				<div>
					<div class="text-4xl mb-4">↩️</div>
					<h3 class="text-xl font-semibold mb-2">365-Day Returns</h3>
					<p class="text-brand-gray-600">No questions asked</p>
				</div>
				<div>
					<div class="text-4xl mb-4">⭐</div>
					<h3 class="text-xl font-semibold mb-2">62,000+ Reviews</h3>
					<p class="text-brand-gray-600">Trusted by millions</p>
				</div>
			</div>
		</div>
	</section>
</div>
