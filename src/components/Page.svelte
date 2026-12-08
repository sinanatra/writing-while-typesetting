<script>
  let {
    html = "",
    head = "",
    foot = "",
    number = null,
    side = "rig",
    print = false,
    style = "",
    inner_style = "",
  } = $props();

  const screen_classes = {
    page: "page",
    head: "page-running-header",
    inner: "page-inner preview",
    foot: "page-running-footer",
    number: "page-number",
  };
  const print_classes = {
    page: "print-page",
    head: "print-running-header",
    inner: "print-inner",
    foot: "print-running-footer",
    number: "print-page-number",
  };

  const cls = $derived(print ? print_classes : screen_classes);
</script>

<div class={cls.page} {style}>
  <div class={cls.head}>{head}</div>
  <div class={cls.inner} class:fullpage={html.includes("img-page")} style={inner_style}>
    {@html html}
  </div>
  <div class={cls.foot}>{foot}</div>
  {#if number != null}
    <div class="{cls.number} {side}">{number}</div>
  {/if}
</div>
