<script>
  let { label, accept, multiple = false, onfiles } = $props();
  let input;

  function change() {
    const files = Array.from(input.files ?? []);
    input.value = "";
    if (files.length) onfiles(files);
  }
</script>

<input
  bind:this={input}
  type="file"
  {accept}
  {multiple}
  style="display:none"
  onchange={change}
/>
<button onclick={() => input.click()}>{label}</button>
