<script>
  import Page from "./Page.svelte";
  import { page_at, page_side, spread_indices } from "../lib/book.js";

  let { book, mode = "pages", arrangement = "sequential", inner_style = "" } = $props();

  const spreads = $derived(
    mode === "spreads" ? spread_indices(book.pages.length, arrangement) : []
  );
</script>

<div id="print-root" aria-hidden="true" style="display:none">
  {#if mode === "pages"}
    {#each book.pages as _, i}
      <Page print {...page_at(book, i)} side={page_side(i)} />
    {/each}
  {:else}
    {#each spreads as [left, right]}
      <div class="print-sheet">
        <Page print {...page_at(book, left)} side="lef" {inner_style} />
        <div class="print-gutter"></div>
        <Page print {...page_at(book, right)} side="rig" {inner_style} />
      </div>
    {/each}
  {/if}
</div>
