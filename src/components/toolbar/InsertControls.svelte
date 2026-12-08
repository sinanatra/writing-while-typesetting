<script>
  import FileButton from "../FileButton.svelte";
  import { markers, div_block } from "../../lib/text_edit.js";

  let { columns, oninsert, onwrap, onimages } = $props();

  const span_all = div_block('class="span-all"');
  const cols = (n) => div_block(`class="cols" style="column-count:${n};"`);
</script>

<div class="group right">
  <button onclick={() => oninsert(markers.head)}>+ Head</button>
  <button onclick={() => oninsert(markers.foot)}>+ Foot</button>
  <FileButton label="+ Image" accept="image/*" multiple onfiles={(f) => onimages(f, false)} />
  <FileButton label="+ Full Image" accept="image/*" multiple onfiles={(f) => onimages(f, true)} />
  <button onclick={() => onwrap(span_all)}>Span all</button>
  {#each Array(columns) as _, i}
    <button onclick={() => onwrap(cols(i + 1))}>{i + 1} col</button>
  {/each}
  <button onclick={() => oninsert(markers.col_break)}>+ Col Break</button>
  <button onclick={() => oninsert(markers.row_break)}>+ Row Break</button>
  <button onclick={() => oninsert(markers.page_break)}>+ Page Break</button>
</div>
