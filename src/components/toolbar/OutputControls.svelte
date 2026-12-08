<script>
  import FileButton from "../FileButton.svelte";
  import { settings, book_snapshot, apply_book } from "../../lib/settings.svelte.js";
  import { export_book, read_book_file } from "../../lib/save_import.js";

  let { onimported } = $props();

  async function import_book([file]) {
    const data = await read_book_file(file);
    if (!data) return;
    apply_book(data);
    onimported?.();
  }

  function print() {
    document.title = settings.title;
    window.print();
  }
</script>

<div class="group right">
  <button onclick={() => export_book(book_snapshot())}>Save</button>
  <FileButton label="Import" accept="application/json" onfiles={import_book} />
  <div class="group">
    <label>
      Print
      <select bind:value={settings.print_mode}>
        <option value="pages">Single pages</option>
        <option value="spreads">Spreads (2-up)</option>
      </select>
    </label>
    {#if settings.print_mode === "spreads"}
      <label>
        Gutter
        <input type="number" min="0" step="1" bind:value={settings.spread_gutter} /> mm
      </label>
      <label>
        Order
        <select bind:value={settings.arrangement}>
          <option value="sequential">Editorial (1–2, 3–4…)</option>
          <option value="booklet">Booklet (printer spreads)</option>
        </select>
      </label>
    {/if}
  </div>
  <button class="primary" onclick={print}>Print / PDF</button>
</div>
