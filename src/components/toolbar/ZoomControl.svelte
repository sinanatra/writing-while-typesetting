<script>
  import { settings } from "../../lib/settings.svelte.js";
</script>

<div class="zoombar">
  <input type="range" min="25" max="200" step="5" bind:value={settings.preview_zoom} />
  <button type="button" onclick={() => (settings.preview_zoom = 100)}>100%</button>
  <span class="zoomval">{Math.round(settings.preview_zoom)}%</span>
</div>
