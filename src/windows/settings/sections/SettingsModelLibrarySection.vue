<template>
  <SettingsPageScaffold>
    <div class="model-library">
      <div v-if="modelList.length" class="model-library__toolbar">
        <n-input
          v-model:value="query"
          clearable
          :placeholder="$t('settings.model.library.filter')"
          style="max-width: 300px"
          ><template #prefix><Search :size="16" /></template
        ></n-input>
        <n-button type="primary" size="small" :loading="importing" @click="importModel">{{
          $t('settings.model.library.importModel')
        }}</n-button>
        <span class="model-library__count">{{
          $t('settings.model.library.modelCount', { count: modelList.length })
        }}</span>
      </div>

      <div v-if="filtered.length" class="model-grid">
        <article
          v-for="model in filtered"
          :key="model.name"
          class="model-card"
          :class="{ 'model-card--current': currentModelPath === model.path }"
        >
          <div class="model-card__top">
            <div class="model-card__preview" :style="getModelPreviewStyle(model.path)">
              <span>{{ model.name.slice(0, 1).toUpperCase() }}</span>
            </div>
            <span v-if="currentModelPath === model.path" class="model-card__badge">{{
              $t('settings.model.library.current')
            }}</span>
          </div>
          <div class="model-card__body">
            <strong>{{ model.name }}</strong>
            <code class="model-card__path">{{ model.path }}</code>
          </div>
          <div class="model-card__actions">
            <n-button size="small" type="primary" @click.stop="handleLoadModel(model.path)">
              {{
                currentModelPath === model.path
                  ? $t('settings.model.library.reload')
                  : $t('settings.model.library.load')
              }}
            </n-button>
            <n-button
              size="small"
              tertiary
              type="error"
              @click.stop="handleDeleteModel(model.name)"
              >{{ $t('settings.model.library.delete') }}</n-button
            >
          </div>
        </article>
      </div>
      <n-empty v-else-if="modelList.length" :description="$t('settings.search.noResults')" />
      <section v-else class="library-empty">
        <StarCompanion class="portrait" />
        <div class="invitation">
          <h3>{{ $t('settings.model.library.empty') }}</h3>
          <p>{{ $t('settings.model.library.formats') }}</p>
          <n-button type="primary" :loading="importing" @click="importModel"
            ><template #icon><FolderPlus :size="18" /></template
            >{{ $t('settings.model.library.importModel') }}</n-button
          >
        </div>
      </section>
    </div>
  </SettingsPageScaffold>
</template>

<script setup lang="ts">
import StarCompanion from '@/components/StarCompanion.vue'
import { Search, FolderPlus } from 'lucide-vue-next'
import { ref, computed } from 'vue'
import SettingsPageScaffold from '../shared/SettingsPageScaffold.vue'
import { useModelSettingsDomain } from '../domains/createModelSettingsDomain'

const {
  currentModelPath,
  getModelPreviewStyle,
  handleDeleteModel,
  handleImportModel,
  handleLoadModel,
  modelList
} = useModelSettingsDomain()
const importing = ref(false)
const query = ref('')
const filtered = computed(() =>
  modelList.value.filter(m => m.name.toLowerCase().includes(query.value.trim().toLowerCase()))
)
async function importModel() {
  if (importing.value) return
  importing.value = true
  try {
    await handleImportModel()
    query.value = ''
  } finally {
    importing.value = false
  }
}
</script>

<style scoped>
.library-empty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: row-reverse;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 22px;
  padding: 0 0 0 clamp(24px, 3vw, 48px);
  background:
    radial-gradient(ellipse at 77% 78%, #c0ace8, transparent 51%),
    radial-gradient(ellipse at 98% 12%, #785ab0, transparent 48%),
    linear-gradient(125deg, #211c46, #4d4185);
  color: #fff;
}
.library-empty::before,
.library-empty::after {
  content: '';
  position: absolute;
  inset: 14% -12% 8% 42%;
  z-index: -1;
  border-radius: 50%;
  border: 1px solid #ffd3fa55;
  transform: rotate(-28deg);
}
.library-empty::after {
  transform: rotate(24deg);
  inset: 14% -8% -4% 41%;
  border-style: dashed;
}
.invitation {
  width: 46%;
  padding: 42px 0;
}
.portrait {
  align-self: end;
  width: 54%;
  margin-right: -2%;
  margin-top: 22px;
  aspect-ratio: 1.15;
}
.library-empty h3 {
  font-size: clamp(22px, 2.3vw, 30px);
  font-weight: 700;
  letter-spacing: -0.03em;
}
.library-empty p {
  font-size: 14px;
  line-height: 1.8;
  color: #e1ddfa;
  max-width: 310px;
  margin: 12px 0 24px;
  text-wrap: pretty;
}
.library-empty :deep(.n-button) {
  background: #fcf8ff;
  color: #4b3185;
  font-weight: 600;
  padding: 0 22px;
  border-radius: 14px;
}
.library-empty :deep(.n-button:hover) {
  background: #f2e3ff;
  color: #432d80;
}
.library-empty :deep(.n-button__border),
.library-empty :deep(.n-button__state-border) {
  display: none;
}
.model-card__body {
  flex: 1;
  overflow-wrap: anywhere;
}

.model-library__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.model-library__count {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.model-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}

.model-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: var(--desktop-radius-panel);
  background: var(--desktop-panel-bg);
  border: 1px solid var(--desktop-panel-border);
  box-shadow: var(--settings-shadow);
  transition: transform var(--duration-fast) var(--ease-out);
}

.model-card:hover {
  transform: translateY(-2px);
  border-color: rgba(var(--color-accent-rgb), 0.28);
}

.model-card--current {
  border-color: rgba(var(--color-accent-rgb), 0.4);
  box-shadow: 0 0 0 1px rgba(var(--color-accent-rgb), 0.2);
}

.model-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.model-card__preview {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  color: var(--theme-accent-contrast);
  font-size: 18px;
  font-weight: 700;
}

.model-card__badge {
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--settings-bg-active);
  color: var(--color-accent);
  font-weight: 600;
}

.model-card__body strong {
  display: block;
  font-size: 14px;
  margin-bottom: 6px;
}

.model-card__path {
  display: block;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--color-text-tertiary);
  word-break: break-all;
  line-height: 1.45;
}

.model-card__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 4px;
}
</style>
