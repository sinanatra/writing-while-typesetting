<script>
  import { page_sizes } from "../../lib/formats";
  import { settings } from "../../lib/settings.svelte.js";

  const margin_fields = [
    ["T", "top"],
    ["R", "right"],
    ["B", "bottom"],
    ["L", "left"],
  ];

  const reset_margins = () => {
    settings.margins = { ...page_sizes[settings.page_size].margins };
  };
</script>

<div class="group">
  <label>
    PDF Title
    <input type="text" bind:value={settings.title} placeholder="Title…" />
  </label>
  <label>
    Size
    <select bind:value={settings.page_size}>
      {#each Object.values(page_sizes) as s}
        <option value={s.id}>{s.label}</option>
      {/each}
    </select>
  </label>
  <button onclick={reset_margins}>Reset margins</button>
</div>

<div class="group">
  {#each margin_fields as [label, side]}
    <label>
      {label}
      <input type="number" min="0" step="1" bind:value={settings.margins[side]} /> mm
    </label>
  {/each}
</div>

<div class="group">
  <label>
    Cols <input type="number" min="1" step="1" bind:value={settings.columns} />
  </label>
  <label>
    Gap <input type="number" min="0" step="1" bind:value={settings.column_gap} /> mm
  </label>
</div>
