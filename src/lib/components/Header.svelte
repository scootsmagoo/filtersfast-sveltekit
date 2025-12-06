<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { cartItemCount } from '$lib/stores/cart';
	import { ShoppingCart, Search, Phone, Menu, X, User } from 'lucide-svelte';
	import { goto } from '$app/navigation';

	let mobileMenuOpen = $state(false);
	let searchQuery = $state('');
	let showSearchPreview = $state(false);

	function handleSearchSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (searchQuery.trim()) {
			showSearchPreview = false;
			goto(`/search?q=${encodeURIComponent(searchQuery)}`);
		}
	}

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}
</script>

<header class="sticky top-0 z-50 bg-white shadow-md">
	<!-- Top Banner -->
	<div class="bg-brand-orange text-white py-2">
		<div class="container-custom">
			<div class="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
				<div class="flex flex-wrap items-center gap-x-4 gap-y-1">
					<span class="font-semibold">⭐ Over 62,000 5-star reviews</span>
					<span class="hidden md:inline">Free Shipping on Orders $99+</span>
				</div>
				<div class="flex flex-wrap items-center gap-x-4 gap-y-1 justify-end">
					<a href="/support" class="hidden md:inline hover:underline font-medium">Support</a>
					<a href="/track-order" class="hidden sm:inline hover:underline font-medium">Track Order</a>
					<div class="flex items-center gap-2">
						<Phone class="w-4 h-4" />
						<span class="font-semibold">1-866-438-3458</span>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Main Header -->
	<div class="container-custom py-4">
		<div class="flex items-center justify-between gap-4">
			<!-- Logo -->
			<a href="/" class="flex items-center">
				<span class="text-2xl font-bold text-brand-blue">FiltersFast</span>
			</a>

			<!-- Desktop Search -->
			<form onsubmit={handleSearchSubmit} class="hidden md:flex flex-1 max-w-2xl mx-8">
				<div class="relative w-full">
					<input
						type="text"
						placeholder="Search for filters..."
						class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
						bind:value={searchQuery}
					/>
					<button
						type="submit"
						class="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-gray-500 hover:text-brand-orange"
						aria-label="Search"
					>
						<Search class="w-5 h-5" />
					</button>
				</div>
			</form>

			<!-- Right Side Actions -->
			<div class="flex items-center gap-4">
				<!-- Account -->
				<a href="/sign-in" class="hidden md:flex items-center gap-2 text-brand-gray-700 hover:text-brand-orange">
					<User class="w-5 h-5" />
					<span class="text-sm">Account</span>
				</a>

				<!-- Cart -->
				<a href="/cart" class="relative flex items-center gap-2 text-brand-gray-700 hover:text-brand-orange">
					<ShoppingCart class="w-5 h-5" />
					{#if $cartItemCount > 0}
						<span
							class="absolute -top-2 -right-2 bg-brand-orange text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
						>
							{$cartItemCount}
						</span>
					{/if}
					<span class="hidden sm:inline text-sm">Cart</span>
				</a>

				<!-- Mobile Menu Button -->
				<button
					type="button"
					onclick={toggleMobileMenu}
					class="md:hidden p-2 text-brand-gray-700 hover:text-brand-orange"
					aria-label="Toggle menu"
				>
					{#if mobileMenuOpen}
						<X class="w-6 h-6" />
					{:else}
						<Menu class="w-6 h-6" />
					{/if}
				</button>
			</div>
		</div>

		<!-- Mobile Search -->
		<form onsubmit={handleSearchSubmit} class="md:hidden mt-4">
			<div class="relative">
				<input
					type="text"
					placeholder="Search for filters..."
					class="w-full px-4 py-2 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
					bind:value={searchQuery}
				/>
				<button
					type="submit"
					class="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-gray-500 hover:text-brand-orange"
					aria-label="Search"
				>
					<Search class="w-5 h-5" />
				</button>
			</div>
		</form>

		<!-- Mobile Menu -->
		{#if mobileMenuOpen}
			<nav class="md:hidden mt-4 pb-4 border-t border-brand-gray-200 pt-4">
				<div class="flex flex-col gap-4">
					<a href="/refrigerator-filters" class="text-brand-gray-700 hover:text-brand-orange">Refrigerator Filters</a>
					<a href="/air-filters" class="text-brand-gray-700 hover:text-brand-orange">Air Filters</a>
					<a href="/water-filters" class="text-brand-gray-700 hover:text-brand-orange">Water Filters</a>
					<a href="/pool-filters" class="text-brand-gray-700 hover:text-brand-orange">Pool Filters</a>
					<a href="/sign-in" class="text-brand-gray-700 hover:text-brand-orange">Sign In</a>
				</div>
			</nav>
		{/if}
	</div>

	<!-- Desktop Navigation -->
	<nav class="hidden md:block border-t border-brand-gray-200">
		<div class="container-custom">
			<div class="flex items-center gap-6 py-3">
				<a href="/refrigerator-filters" class="text-brand-gray-700 hover:text-brand-orange font-medium"
					>Refrigerator Filters</a
				>
				<a href="/air-filters" class="text-brand-gray-700 hover:text-brand-orange font-medium">Air Filters</a>
				<a href="/water-filters" class="text-brand-gray-700 hover:text-brand-orange font-medium">Water Filters</a>
				<a href="/pool-filters" class="text-brand-gray-700 hover:text-brand-orange font-medium">Pool Filters</a>
				<a href="/sale" class="text-brand-orange font-semibold">Sale</a>
			</div>
		</div>
	</nav>
</header>

