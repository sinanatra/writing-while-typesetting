<script>
  import { settings } from "../../lib/settings.svelte.js";

  let { onscale } = $props();

  const fonts = [
    ["Georgia, Times New Roman, serif", "Serif"],
    ["Helvetica, Arial, sans-serif", "Sans"],
    ["Courier, monospace", "Mono"],
  ];
</script>

<div class="group">
  <label>
    Font
    <select bind:value={settings.font_family}>
      {#each fonts as [value, label]}
        <option {value}>{label}</option>
      {/each}
    </select>
  </label>
  <label>
    Size
    <input type="number" min="3" step="0.5" bind:value={settings.base_font_pt} /> pt
  </label>
  <label>
    LH <input type="number" min="0.5" step="0.1" bind:value={settings.line_height} />
  </label>
  <button onclick={() => onscale(-0.1)}>A−</button>
  <button onclick={() => onscale(0.1)}>A+</button>
  <label>
    <select bind:value={settings.justify}>
      <option value="left">Ragged</option>
      <option value="justify">Justify</option>
    </select>
  </label>
  <label>
    <select bind:value={settings.hyphens}>
      <option value="none">No hyphens</option>
      <option value="auto">Hyphens auto</option>
    </select>
  </label>
</div>
