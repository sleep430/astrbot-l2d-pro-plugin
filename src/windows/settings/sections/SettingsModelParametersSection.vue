<template>
  <SettingsPageScaffold>
    <template #headerExtra>
      <n-space>
        <n-button :loading="loading" @click="refresh">{{ $t('params.refresh') }}</n-button>
        <n-button :disabled="!parameters.some(i => i.overridden)" @click="resetAll">
          {{ $t('params.resetAll') }}
        </n-button>
      </n-space>
    </template>
    <div class="toolbar">
      <n-input v-model:value="keyword" clearable :placeholder="$t('params.search')" />
      <span>{{ filtered.length }} / {{ parameters.length }}</span>
    </div>
    <n-alert v-if="error" type="error">{{ error }}</n-alert>
    <n-empty
      v-else-if="!parameters.length && !loading"
      :description="$t('settings.model.current.notLoaded')"
    />
    <n-empty
      v-else-if="parameters.length && !filtered.length"
      :description="$t('settings.search.noResults')"
    />
    <div v-else class="list">
      <article v-for="item in filtered" :key="item.id" class="row">
        <header>
          <code>{{ item.id }}</code>
          <span>{{ fmt(item.minimumValue) }} ～ {{ fmt(item.maximumValue) }}</span>
        </header>
        <div class="controls">
          <input
            type="range"
            :aria-label="item.id"
            :min="item.minimumValue"
            :max="item.maximumValue"
            :step="step(item)"
            :value="item.value"
            @input="update(item, Number(($event.target as HTMLInputElement).value))"
          />
          <n-input-number
            :value="item.value"
            :min="item.minimumValue"
            :max="item.maximumValue"
            :step="step(item)"
            size="small"
            @update:value="(v: number | null) => v !== null && update(item, v)"
          />
          <n-button size="small" :disabled="!item.overridden" @click="reset(item)">
            {{ $t('params.reset') }}
          </n-button>
        </div>
        <footer>
          <span>{{ $t('params.default') }} {{ fmt(item.defaultValue) }}</span>
          <b v-if="item.overridden">{{ $t('params.active') }}</b>
        </footer>
      </article>
    </div>
  </SettingsPageScaffold>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SettingsPageScaffold from '../shared/SettingsPageScaffold.vue'
const { t } = useI18n()
type Item = {
  id: string
  value: number
  defaultValue: number
  minimumValue: number
  maximumValue: number
  overridden: boolean
}
const parameters = ref<Item[]>([])
const keyword = ref('')
const loading = ref(false)
const error = ref('')
const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return q ? parameters.value.filter(i => i.id.toLowerCase().includes(q)) : parameters.value
})
const fmt = (v: number) => Number(v.toFixed(4)).toString()
const step = (i: Item) => Math.max((i.maximumValue - i.minimumValue) / 500, 0.001)
async function refresh() {
  loading.value = true
  error.value = ''
  try {
    const r = await window.electron.model.getParameters()
    if (!r.success) throw new Error(r.error || t('params.failed'))
    parameters.value = r.parameters ?? []
  } catch (e: any) {
    error.value = e?.message || String(e)
  } finally {
    loading.value = false
  }
}
async function applyChange(request: Promise<{ success: boolean; error?: string }>, reload = false) {
  try {
    const result = await request
    if (!result.success) throw new Error(result.error || t('params.writeFailed'))
    if (reload) await refresh()
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : String(reason)
  }
}

function update(item: Item, value: number) {
  item.value = Math.min(item.maximumValue, Math.max(item.minimumValue, value))
  item.overridden = true
  return applyChange(window.electron.model.setParameter({ id: item.id, value: item.value }))
}

function reset(item: Item) {
  return applyChange(window.electron.model.clearParameter(item.id), true)
}

function resetAll() {
  return applyChange(window.electron.model.clearParameter(), true)
}

onMounted(refresh)
</script>
<style scoped>
.toolbar {
  display: grid;
  grid-template-columns: minmax(220px, 420px) auto;
  gap: 12px;
  align-items: center;
  font-size: 13px;
  color: var(--color-text-secondary);
}
.list {
  display: grid;
  gap: 10px;
  padding-bottom: 24px;
}
.row {
  padding: 14px 16px;
  border: 1px solid var(--settings-border);
  border-radius: 12px;
  background: var(--settings-bg-surface);
}
header,
footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
}
header code {
  font-weight: 650;
  word-break: break-all;
}
header span,
footer {
  color: var(--color-text-tertiary);
  font-size: 12px;
}
.controls {
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 140px auto;
  gap: 12px;
  align-items: center;
  margin: 12px 0 8px;
}
.controls input {
  width: 100%;
  accent-color: var(--color-accent);
}
footer b {
  color: var(--color-accent);
}
@media (max-width: 720px) {
  .controls {
    grid-template-columns: 1fr 120px;
  }
  .controls button {
    grid-column: 1/-1;
  }
}
</style>
