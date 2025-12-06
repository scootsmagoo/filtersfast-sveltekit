# Next.js vs SvelteKit - Code Comparison

This document highlights the key differences between the Next.js and SvelteKit implementations.

## 📁 File Structure Comparison

### Next.js Structure
```
app/
  layout.tsx          # Root layout
  page.tsx            # Homepage
  cart/page.tsx       # Cart page
components/
  layout/Header.tsx   # Header component
lib/
  cart-context.tsx    # React Context for cart
```

### SvelteKit Structure
```
src/routes/
  +layout.svelte      # Root layout
  +page.svelte        # Homepage
  cart/+page.svelte   # Cart page
src/lib/
  components/Header.svelte  # Header component
  stores/cart.ts      # Svelte store for cart
```

## 🔄 State Management Comparison

### Next.js (React Context)
```tsx
// lib/cart-context.tsx
'use client';
import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  const { state, dispatch } = context;
  
  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };
  
  return { ...state, addItem };
}
```

**Usage:**
```tsx
function ProductCard() {
  const { addItem, itemCount } = useCart();
  return <button onClick={() => addItem(product)}>Add to Cart</button>;
}
```

### SvelteKit (Svelte Stores)
```ts
// lib/stores/cart.ts
import { writable, derived } from 'svelte/store';

function createCartStore() {
  const { subscribe, set, update } = writable([]);
  
  return {
    subscribe,
    addItem: (item) => {
      update(items => {
        const existing = items.find(i => i.id === item.id);
        return existing 
          ? items.map(i => i.id === item.id ? {...i, qty: i.qty + 1} : i)
          : [...items, {...item, qty: 1}];
      });
    }
  };
}

export const cart = createCartStore();
export const cartItemCount = derived(cart, $cart => 
  $cart.reduce((sum, item) => sum + item.quantity, 0)
);
```

**Usage:**
```svelte
<script>
  import { cart, cartItemCount } from '$lib/stores/cart';
</script>

<button onclick={() => cart.addItem(product)}>
  Add to Cart ({$cartItemCount})
</button>
```

**Key Difference:** Svelte stores are automatically reactive - no hooks needed!

## 🎨 Component Syntax Comparison

### Next.js (React)
```tsx
'use client';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header>
      <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? 'Close' : 'Open'}
      </button>
      {mobileMenuOpen && <nav>...</nav>}
    </header>
  );
}
```

### SvelteKit (Svelte)
```svelte
<script lang="ts">
  let mobileMenuOpen = $state(false);
</script>

<header>
  <button onclick={() => mobileMenuOpen = !mobileMenuOpen}>
    {mobileMenuOpen ? 'Close' : 'Open'}
  </button>
  {#if mobileMenuOpen}
    <nav>...</nav>
  {/if}
</header>
```

**Key Differences:**
- Svelte: `$state` for reactive variables (Svelte 5)
- Svelte: `onclick` instead of `onClick`
- Svelte: `{#if}` blocks instead of `{condition && ...}`
- Svelte: No JSX - uses template syntax

## 📦 Bundle Size Comparison

### Expected Results:
- **Next.js:** ~150-200KB (React runtime + virtual DOM)
- **SvelteKit:** ~50-80KB (compiled to vanilla JS)

**To compare:**
```bash
# Next.js
cd filtersfast-next
npm run build
# Check .next/static/chunks/

# SvelteKit
cd filtersfast-sveltekit
npm run build
# Check build/_app/immutable/
```

## 🚀 Performance Comparison

### Next.js
- Virtual DOM overhead
- Runtime framework code
- Larger initial bundle
- Good for complex React ecosystems

### SvelteKit
- No virtual DOM (compiled away)
- Smaller bundle size
- Faster initial load
- Less runtime overhead

## 💡 Key Takeaways

1. **Less Boilerplate:** SvelteKit requires less code for similar functionality
2. **Automatic Reactivity:** No hooks or manual dependency tracking
3. **Smaller Bundles:** Compiled to vanilla JS = better performance
4. **Similar Concepts:** Both use file-based routing, component architecture
5. **Different Syntax:** Svelte uses templates, React uses JSX

## 🧪 Testing Both Versions

1. **Start Next.js version:**
   ```bash
   cd filtersfast-next
   npm run dev
   # Visit http://localhost:3000
   ```

2. **Start SvelteKit version:**
   ```bash
   cd filtersfast-sveltekit
   npm run dev
   # Visit http://localhost:5173
   ```

3. **Compare:**
   - Code structure
   - Bundle sizes
   - Developer experience
   - Performance (Lighthouse scores)

---

**Note:** This is a simplified mockup. The full Next.js version has 100+ features that aren't included here for comparison purposes.

