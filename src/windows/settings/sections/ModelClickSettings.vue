<template>
  <SettingsSubsection :title="$t('click.title')" :description="$t('click.desc')">
    <n-form label-placement="top" :show-feedback="false">
      <n-radio-group v-model:value="settings.mode" class="mode">
        <n-radio-button value="hitArea">{{ t('click.precise') }}</n-radio-button>
        <n-radio-button value="zones">{{ t('click.zones') }}</n-radio-button>
      </n-radio-group>
      <div class="click-options">
        <label v-for="key in switches" :key="key"
          ><NSwitch v-model:value="settings[key]" size="small" />{{ $t('click.' + key) }}</label
        >
        <label v-if="settings.mode === 'hitArea'"
          ><NSwitch v-model:value="settings.fallbackToZones" size="small" />{{
            t('click.fallbackZones')
          }}</label
        >
      </div>
      <template v-if="settings.mode === 'hitArea'">
        <n-alert v-if="!areas.length" type="info">{{ t('click.noAreas') }}</n-alert>
        <div v-else class="click-grid">
          <section
            v-for="{ area, binding } in areas"
            :key="area.id"
            class="zone area"
            :data-area="area.id"
          >
            <header>
              <strong
                >{{ area.name }} <small>{{ area.id }}</small></strong
              >
              <NSwitch
                size="small"
                :value="binding.enabled"
                :aria-label="area.name"
                @update:value="v => patch(area, binding, { enabled: v })"
              />
            </header>
            <div class="motion-row">
              <n-form-item :label="t('click.motion')">
                <NSelect
                  filterable
                  :options="groups"
                  :value="binding.motionGroup"
                  @update:value="v => patch(area, binding, { motionGroup: v, motionIndex: 0 })"
                />
              </n-form-item>
              <n-form-item :label="t('click.index')">
                <n-input-number
                  :min="0"
                  :max="999"
                  :precision="0"
                  :value="binding.motionIndex"
                  @update:value="
                    (v: number | null) => patch(area, binding, { motionIndex: v ?? 0 })
                  "
                />
              </n-form-item>
            </div>
            <div class="pair">
              <n-form-item :label="t('click.expression')">
                <NSelect
                  class="area-expression"
                  filterable
                  :options="expressions"
                  :value="binding.expression"
                  @update:value="v => patch(area, binding, { expression: v })"
                />
              </n-form-item>
              <n-form-item :label="t('click.return')">
                <NSelect
                  clearable
                  :disabled="!settings.expressionAutoReturnEnabled"
                  :options="returns"
                  :placeholder="t('click.inherit')"
                  :value="binding.returnExpression ?? null"
                  @update:value="v => patch(area, binding, { returnExpression: v ?? undefined })"
                />
              </n-form-item>
            </div>
            <details>
              <summary>{{ t('click.overrides') }}</summary>
              <div class="overrides">
                <n-form-item
                  v-for="field in timing"
                  :key="field.key"
                  :label="t('click.' + field.key)"
                >
                  <n-input-number
                    size="small"
                    :min="field.min"
                    :max="field.max"
                    :step="field.step"
                    :value="binding[field.key] ?? null"
                    :placeholder="String(settings[field.key])"
                    @update:value="
                      (v: number | null) => patch(area, binding, { [field.key]: v ?? undefined })
                    "
                  />
                </n-form-item>
              </div>
            </details>
            <div class="actions">
              <NButton size="small" quaternary @click="clearBinding(area)">{{
                t('click.useModel')
              }}</NButton>
              <NButton
                secondary
                type="primary"
                size="small"
                :disabled="busy"
                @click="emit('test', { kind: 'area', id: area.id, settings })"
                ><template #icon><Play :size="14" /></template
                >{{ t('click.preview', { zone: area.name }) }}</NButton
              >
            </div>
          </section>
        </div>
      </template>
      <details
        v-if="settings.mode === 'zones' || settings.fallbackToZones"
        :open="settings.mode === 'zones' || !areas.length"
        class="fallback"
      >
        <summary>{{ t('click.zones') }}</summary>
        <div class="click-grid">
          <section v-for="zone in zones" :key="zone" class="zone">
            <header>
              <strong>{{ $t('click.' + zone) }}</strong
              ><NSwitch
                v-model:value="settings[`${zone}Enabled`]"
                size="small"
                :aria-label="$t('click.' + zone)"
              />
            </header>
            <div class="motion-row">
              <n-form-item :label="$t('click.motion')">
                <NSelect
                  filterable
                  clearable
                  size="small"
                  :options="groups"
                  :value="settings[`${zone}MotionGroup`]"
                  @update:value="v => (settings[`${zone}MotionGroup`] = v ?? '')"
                />
              </n-form-item>
              <n-form-item :label="$t('click.index')">
                <n-input-number
                  size="small"
                  :min="0"
                  :max="999"
                  :precision="0"
                  :value="settings[`${zone}MotionIndex`]"
                  @update:value="(v: number | null) => (settings[`${zone}MotionIndex`] = v ?? 0)"
                />
              </n-form-item>
            </div>
            <n-form-item :label="$t('click.expression')"
              ><NSelect
                clearable
                filterable
                size="small"
                :options="expressions"
                :value="settings[`${zone}Expression`]"
                @update:value="v => (settings[`${zone}Expression`] = v ?? '')"
            /></n-form-item>
            <NButton
              block
              secondary
              size="small"
              :disabled="busy"
              @click="emit('test', { kind: 'zone', zone, settings })"
              ><template #icon><Play :size="14" /></template
              >{{ $t('click.preview', { zone: $t('click.' + zone) }) }}</NButton
            >
          </section>
        </div>
        <label class="ratio"
          >{{ t('click.ratio')
          }}<n-slider
            v-model:value="settings.headRatio"
            :min="0.1"
            :max="0.9"
            :step="0.05"
            :format-tooltip="percent"
          />{{ percent(settings.headRatio) }}</label
        >
      </details>
      <div class="timing">
        <n-form-item :label="t('click.return')"
          ><NSelect
            v-model:value="settings.expressionReturnExpression"
            size="small"
            :options="returns"
            :disabled="!settings.expressionAutoReturnEnabled"
        /></n-form-item>
        <n-form-item v-for="field in fields" :key="field.key" :label="$t('click.' + field.key)">
          <n-input-number
            :value="settings[field.key]"
            :min="field.min"
            :max="field.max"
            :step="field.step"
            size="small"
            :disabled="field.key.startsWith('expression') && !settings.expressionAutoReturnEnabled"
            @update:value="(v: number | null) => (settings[field.key] = v ?? defaults[field.key])"
            ><template #suffix>{{ field.unit }}</template></n-input-number
          >
        </n-form-item>
      </div>
    </n-form>
  </SettingsSubsection>
</template>
<script setup lang="ts">
import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { NButton, NSelect, NSwitch } from 'naive-ui'
import { Play } from 'lucide-vue-next'
import SettingsSubsection from '../shared/SettingsSubsection.vue'
import type { CubismHitAreaInfo, CubismModelInfo } from '@/utils/cubism'
import type { PipelineRequest } from '@/shared/modelPipeline'
import {
  createDefaultLive2DClickSettings,
  areaBinding,
  type AreaBinding,
  type Live2DClickSettings,
  normalizeLive2DClickSettings,
  LIVE2D_CLICK_INTERACTION_SETTINGS_KEY
} from '@/shared/modelClick'
const props = defineProps<{ info: CubismModelInfo; busy: boolean; settings: Live2DClickSettings }>()
const emit = defineEmits<{ test: [PipelineRequest] }>()
const { t } = useI18n()
const defaults = createDefaultLive2DClickSettings()
const settings = props.settings
const areas = computed(() =>
  [...(props.info.hitAreas ?? [])].reverse().map(area => ({
    area,
    binding:
      areaBinding(area, settings, props.info) ??
      ({ enabled: true, motionGroup: '', motionIndex: 0, expression: '' } as AreaBinding)
  }))
)
function patch(area: CubismHitAreaInfo, binding: AreaBinding, change: Partial<AreaBinding>) {
  settings.hitAreas[area.id] = { ...binding, ...change }
}
function clearBinding(area: CubismHitAreaInfo) {
  delete settings.hitAreas[area.id]
  delete settings.hitAreas[area.name]
}
const zones = ['head', 'body'] as const
const switches = ['enabled', 'fallbackToFirst', 'showToast', 'expressionAutoReturnEnabled'] as const
const timing = [
  { key: 'cooldownMs', min: 0, max: 60000, step: 100, unit: 'ms' },
  { key: 'fadeMs', min: 0, max: 5000, step: 50, unit: 'ms' },
  { key: 'priority', min: 0, max: 5, step: 1, unit: '' }
] as const
const fields = [
  ...timing,
  { key: 'expressionAutoReturnSeconds', min: 0, max: 120, step: 0.5, unit: 's' },
  { key: 'expressionReturnFadeMs', min: 0, max: 5000, step: 50, unit: 'ms' }
] as const
const percent = (v: number) => Math.round(v * 100) + '%'
const groups = computed(() => [
  { label: t('click.noMotion'), value: '' },
  ...Object.keys(props.info.motionGroups).map(value => ({ value, label: value }))
])
const options = computed(() => props.info.expressions.map(value => ({ value, label: value })))
const expressions = computed(() => [
  { label: t('click.noExpression'), value: '' },
  ...options.value
])
const returns = computed(() => [{ label: t('click.neutral'), value: '' }, ...options.value])
watch(
  settings,
  value => {
    localStorage.setItem(
      LIVE2D_CLICK_INTERACTION_SETTINGS_KEY,
      JSON.stringify(normalizeLive2DClickSettings(value))
    )
  },
  { deep: true, flush: 'sync' }
)
</script>
<style scoped>
.mode {
  margin-top: 18px;
}
.pair,
.overrides {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.overrides {
  margin-top: 12px;
}
summary {
  cursor: pointer;
  font-size: 13px;
  color: var(--color-text-secondary);
}
.fallback {
  margin: 18px 0;
}
.fallback summary {
  padding: 10px 0;
  font-weight: 600;
}
small {
  color: var(--color-text-tertiary);
  font-weight: 400;
  margin-left: 6px;
}
.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}
.area {
  border-top: 3px solid var(--color-primary);
  align-content: start;
}
.ratio {
  margin-top: 12px;
}

.click-options,
.click-grid,
.timing,
.motion-row {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.click-options {
  margin: 18px 0;
}
label,
header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}
header {
  justify-content: space-between;
  font-size: 15px;
}
.zone {
  display: grid;
  gap: 12px;
  padding: 16px;
  min-width: 0;
  border-radius: 12px;
  border: 1px solid var(--settings-border);
  background: var(--settings-bg-content);
}
.motion-row {
  grid-template-columns: minmax(0, 1fr) 110px;
  gap: 10px;
}
.timing {
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
  margin: 18px 0;
}
.ratio {
  white-space: nowrap;
  gap: 20px;
  font-variant-numeric: tabular-nums;
}
@media (max-width: 1000px) {
  .click-grid {
    grid-template-columns: 1fr;
  }
}
</style>
