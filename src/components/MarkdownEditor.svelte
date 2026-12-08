<script>
  import { tick } from "svelte";

  let { value = $bindable(""), meta = "", status = "", onimages } = $props();
  let textarea;

  const is_image = (f) => f?.type.startsWith("image/");

  // transform(text, start, end) => { text, cursor }
  export function edit(transform) {
    const start = textarea?.selectionStart ?? value.length;
    const end = textarea?.selectionEnd ?? value.length;
    const result = transform(value, start, end);
    value = result.text;
    tick().then(() => {
      textarea?.setSelectionRange(result.cursor, result.cursor);
      textarea?.focus();
    });
  }

  export const focus = () => textarea?.focus();

  function drop(e) {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files ?? []).filter(is_image);
    if (files.length) onimages(files);
  }

  function paste(e) {
    const item = Array.from(e.clipboardData?.items ?? []).find(is_image);
    if (!item) return;
    e.preventDefault();
    onimages([item.getAsFile()]);
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<section class="left" ondragover={(e) => e.preventDefault()} ondrop={drop}>
  <div class="editor">
    <div class="header">
      <div>Markdown</div>
      <div class="meta">{meta}</div>
    </div>
    <textarea bind:value bind:this={textarea} spellcheck="false" onpaste={paste}></textarea>
    <div class="hint storage-indicator">{status}</div>
  </div>
</section>
