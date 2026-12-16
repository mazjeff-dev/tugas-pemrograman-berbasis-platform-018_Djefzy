<script lang="ts">
  interface Props {
    label: string
    value: string
    description: string
  }

  let { label, value, description }: Props = $props()
</script>

<div class="rounded-xl border border-slate-200 bg-white p-4">
  <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
  <p class="mt-2 text-lg font-bold text-slate-800">{value}</p>
  <p class="mt-1 text-xs leading-5 text-slate-500">{description}</p>
</div>
