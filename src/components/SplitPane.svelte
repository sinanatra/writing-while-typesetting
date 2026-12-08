<script>
  let { percent = $bindable(50), min = 20, max = 80, left, right } = $props();
  let container;

  function start_drag(e) {
    const x0 = e.clientX;
    const p0 = percent;
    const total = container.clientWidth || 1;

    const move = (ev) => {
      const next = Math.round((p0 + ((ev.clientX - x0) / total) * 100) * 10) / 10;
      percent = Math.max(min, Math.min(max, next));
    };
    const stop = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", stop);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", stop);
  }
</script>

<div
  class="workspace"
  bind:this={container}
  style="grid-template-columns:{percent}% 8px {100 - percent}%"
>
  {@render left()}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="splitter" onmousedown={start_drag} title="Drag to resize"></div>
  {@render right()}
</div>
