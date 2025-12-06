<script lang="ts">
	// Simple footer component
</script>

<footer class="bg-brand-gray-800 text-white mt-auto">
	<div class="container-custom py-12">
		<div class="grid grid-cols-1 md:grid-cols-4 gap-8">
			<div>
				<h3 class="text-lg font-bold mb-4">FiltersFast</h3>
				<p class="text-brand-gray-300 text-sm">
					America's Top Online Filtration Retailer. Huge Selection. Unbeatable Quality.
				</p>
			</div>
			<div>
				<h4 class="font-semibold mb-4">Shop</h4>
				<ul class="space-y-2 text-sm text-brand-gray-300">
					<li><a href="/refrigerator-filters" class="hover:text-white">Refrigerator Filters</a></li>
					<li><a href="/air-filters" class="hover:text-white">Air Filters</a></li>
					<li><a href="/water-filters" class="hover:text-white">Water Filters</a></li>
					<li><a href="/pool-filters" class="hover:text-white">Pool Filters</a></li>
				</ul>
			</div>
			<div>
				<h4 class="font-semibold mb-4">Support</h4>
				<ul class="space-y-2 text-sm text-brand-gray-300">
					<li><a href="/support" class="hover:text-white">Help Center</a></li>
					<li><a href="/track-order" class="hover:text-white">Track Order</a></li>
					<li><a href="/returns" class="hover:text-white">Returns</a></li>
					<li><a href="/contact" class="hover:text-white">Contact Us</a></li>
				</ul>
			</div>
			<div>
				<h4 class="font-semibold mb-4">Account</h4>
				<ul class="space-y-2 text-sm text-brand-gray-300">
					<li><a href="/sign-in" class="hover:text-white">Sign In</a></li>
					<li><a href="/account" class="hover:text-white">My Account</a></li>
					<li><a href="/account/orders" class="hover:text-white">Order History</a></li>
				</ul>
			</div>
		</div>
		<div class="border-t border-brand-gray-700 mt-8 pt-8 text-center text-sm text-brand-gray-400">
			<p>&copy; {new Date().getFullYear()} FiltersFast. All rights reserved.</p>
		</div>
	</div>
</footer>

