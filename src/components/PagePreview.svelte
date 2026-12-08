<script>
  import Page from "./Page.svelte";
  import { page_at, page_side } from "../lib/book.js";

  let { book, layout, zoom = 100 } = $props();

  const scale = $derived(Math.max(10, Math.min(400, zoom)) / 100);
</script>

<div class="spreads-viewport">
  <div class="spreads-scale" style="transform:scale({scale}); transform-origin: top left;">
    <div class="spreads">
      {#each book.pages as _, i}
        <Page
          {...page_at(book, i)}
          side={page_side(i)}
          style={layout.page_style}
          inner_style={layout.inner_style}
        />
      {/each}
    </div>
  </div>
</div>
