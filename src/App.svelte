<script>
  import { onMount, onDestroy, tick } from "svelte";
  import { settings } from "./lib/settings.svelte.js";
  import { compute_layout } from "./lib/layout.js";
  import { empty_book } from "./lib/book.js";
  import { preprocess_markdown } from "./lib/markers";
  import { paginate } from "./lib/paginate";
  import { inject_print_css } from "./lib/print_css";
  import { insert_text, wrap_selection, scale_font, image_markup } from "./lib/text_edit.js";
  import {
    save_image_to_idb,
    hydrate_html,
    gc_unused_images,
    current_usage_mb,
    revoke_all_blob_urls,
  } from "./lib/images";

  import PageSetupControls from "./components/toolbar/PageSetupControls.svelte";
  import TypographyControls from "./components/toolbar/TypographyControls.svelte";
  import InsertControls from "./components/toolbar/InsertControls.svelte";
  import OutputControls from "./components/toolbar/OutputControls.svelte";
  import ZoomControl from "./components/toolbar/ZoomControl.svelte";
  import SplitPane from "./components/SplitPane.svelte";
  import MarkdownEditor from "./components/MarkdownEditor.svelte";
  import PagePreview from "./components/PagePreview.svelte";
  import PrintRoot from "./components/PrintRoot.svelte";

  const layout = $derived(compute_layout(settings));
  const content_html = $derived(preprocess_markdown(settings.markdown));

  let editor;
  let measurer;
  let hydrated_html = $state("");
  let book = $state.raw(empty_book);
  let storage_mb = $state(null);

  let render_timer;
  function schedule_render() {
    clearTimeout(render_timer);
    render_timer = setTimeout(render, 60);
  }

  async function render() {
    if (!measurer) return;
    hydrated_html = await hydrate_html(content_html);
    await tick();
    book = paginate({
      measurer_el: measurer,
      page_px: layout.page_px,
      pad: layout.pad,
      columns: settings.columns,
      column_gap: settings.column_gap,
    });
    inject_print_css({ ...settings, size: layout.size });
  }

  $effect(() => {
    [content_html, layout, settings.print_mode, settings.spread_gutter];
    schedule_render();
  });

  const insert = (snippet) => editor.edit((t, s, e) => insert_text(t, s, e, snippet));
  const wrap = (fn) => editor.edit((t, s, e) => wrap_selection(t, s, e, fn));
  const scale = (delta) => editor.edit((t, s, e) => scale_font(t, s, e, delta));

  async function refresh_storage() {
    storage_mb = await current_usage_mb();
  }

  async function insert_image(file, full) {
    const { key, file: saved } = await save_image_to_idb(file);
    insert(image_markup(key, saved.name, full));
    await gc_unused_images(settings.markdown).catch(() => {});
    await refresh_storage();
  }

  let image_queue = Promise.resolve();
  function add_images(files, full = false) {
    for (const file of files) {
      image_queue = image_queue
        .then(() => insert_image(file, full))
        .catch(console.error);
    }
  }

  onMount(() => {
    editor.focus();
    refresh_storage();
  });

  onDestroy(revoke_all_blob_urls);
</script>

<div class="topbar">
  <PageSetupControls />
</div>

<div class="topbar">
  <TypographyControls onscale={scale} />
  <InsertControls
    columns={settings.columns}
    oninsert={insert}
    onwrap={wrap}
    onimages={add_images}
  />
  <OutputControls onimported={schedule_render} />
  <ZoomControl />
</div>

<SplitPane bind:percent={settings.left_percent}>
  {#snippet left()}
    <MarkdownEditor
      bind:this={editor}
      bind:value={settings.markdown}
      meta="{book.pages.length} pages · {settings.columns} col"
      status={storage_mb == null ? "" : `Storage ${storage_mb.toFixed(1)} MB`}
      onimages={add_images}
    />
  {/snippet}

  {#snippet right()}
    <section class="right">
      <div id="measurer" bind:this={measurer} style={layout.measurer_style}>
        {@html hydrated_html}
      </div>
      <PagePreview {book} {layout} zoom={settings.preview_zoom} />
      <PrintRoot
        {book}
        mode={settings.print_mode}
        arrangement={settings.arrangement}
        inner_style={layout.inner_style}
      />
    </section>
  {/snippet}
</SplitPane>
