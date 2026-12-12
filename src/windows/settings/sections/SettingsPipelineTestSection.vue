<template>
  <SettingsPageScaffold>
    <template #headerExtra
      ><n-button size="small" :loading="loading" @click="refresh">{{
        t('params.refresh')
      }}</n-button></template
    >
    <n-alert v-if="error" type="warning">{{ error }}</n-alert>
    <template v-if="info">
      <div class="summary">
        <strong>{{ info.name }}</strong
        ><span>{{
          t('click.summary', {
            areas: info.hitAreas?.length ?? 0,
            expressions: info.expressions.length,
            motions: motions.length
          })
        }}</span>
      </div>
      <ModelClickSettings :info="info" :settings="settings" :busy="busy" @test="run" />
      <SettingsSubsection :title="t('click.suite')">
        <div v-if="info.expressions.length" class="row">
          <n-select
            v-model:value="expression"
            filterable
            :options="info.expressions.map(value => ({ label: value, value }))"
          />
          <n-button :disabled="busy" @click="run({ kind: 'expression', id: expression })">{{
            t('click.preview', { zone: t('click.expression') })
          }}</n-button>
        </div>
        <div v-if="motions.length" class="row">
          <n-select v-model:value="motion" filterable :options="motions" />
          <n-button :disabled="busy" @click="run(motionRequest())">{{
            t('click.preview', { zone: t('click.motion') })
          }}</n-button>
        </div>
        <n-space>
          <n-button :disabled="busy" @click="run({ kind: 'tracking', x: 0.25, y: 0.25 })">{{
            t('click.tracking')
          }}</n-button>
          <n-button :disabled="busy" @click="run(perform())">{{ t('click.perform') }}</n-button>
          <n-button type="primary" :loading="busy" @click="suite">{{ t('click.runAll') }}</n-button>
        </n-space>
        <div v-if="reports.length" class="results" aria-live="polite">
          <header>
            <strong>{{ t('click.results') }}</strong
            ><n-button size="tiny" @click="reports = []">{{ t('click.clear') }}</n-button>
          </header>
          <div v-for="(report, i) in reports" :key="i" class="result">
            <n-tag :type="report.success ? 'success' : 'error'" size="small">{{
              report.label
            }}</n-tag>
            <span>{{ report.detail }}</span
            ><small>{{ report.ms }} ms</small>
          </div>
        </div>
      </SettingsSubsection>
    </template>
  </SettingsPageScaffold>
</template>
<script setup lang="ts">
import { ref, reactive, computed, watch, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useMessage } from 'naive-ui'
import SettingsPageScaffold from '../shared/SettingsPageScaffold.vue'
import SettingsSubsection from '../shared/SettingsSubsection.vue'
import ModelClickSettings from './ModelClickSettings.vue'
import { useModelSettingsDomain } from '../domains/createModelSettingsDomain'
import type { CubismModelInfo } from '@/utils/cubism'
import { loadLive2DClickSettings } from '@/shared/modelClick'
import type { PipelineRequest } from '@/shared/modelPipeline'
const { t } = useI18n()
const message = useMessage()
const api = window.electron.model
const { currentModelPath } = useModelSettingsDomain()
const settings = reactive(loadLive2DClickSettings())
const info = ref<CubismModelInfo>()
const motion = ref(0),
  expression = ref(''),
  error = ref(''),
  busy = ref(false),
  loading = ref(false)
const reports = ref<{ success: boolean; label: string; detail: string; ms: number }[]>([])
const motions = computed(() =>
  Object.entries(info.value?.motionGroups ?? {})
    .flatMap(([group, list]) =>
      list.map(({ index }) => ({ group, index, label: group + ' [' + index + ']' }))
    )
    .map((m, value) => ({ ...m, value }))
)
let revision = 0
async function refresh() {
  const token = ++revision
  loading.value = true
  error.value = ''
  try {
    const result = await api.pipeline({ kind: 'inspect' })
    if (token !== revision) return
    info.value = result.info
    error.value = result.error || ''
    motion.value = 0
    expression.value = info.value?.expressions[0] ?? ''
    reports.value = []
  } catch (e) {
    error.value = String(e)
  } finally {
    if (token === revision) loading.value = false
  }
}
watch(currentModelPath, refresh, { immediate: true })
onUnmounted(() => revision++)
function motionRequest() {
  const { group = '', index = 0 } = motions.value[motion.value] ?? {}
  return { kind: 'motion' as const, group, index }
}
function perform() {
  return { ...motionRequest(), kind: 'perform' as const, id: expression.value }
}
async function test(request: PipelineRequest, notify: boolean) {
  const start = performance.now()
  const label =
    request.kind === 'area'
      ? request.id
      : request.kind === 'zone'
        ? t('click.' + request.zone)
        : t('click.' + request.kind)
  const result = await api.pipeline(JSON.parse(JSON.stringify(request)))
  const detail = [...(result.output ?? []), result.error].filter(Boolean).join(' · ')
  reports.value.unshift({
    success: result.success,
    label,
    detail,
    ms: Math.round(performance.now() - start)
  })
  reports.value.length = Math.min(reports.value.length, 50)
  if (notify) message[result.success ? 'success' : 'warning'](label + ' · ' + detail)
}
async function run(request: PipelineRequest) {
  if (busy.value) return
  busy.value = true
  try {
    await test(request, true)
  } catch (e) {
    message.error(String(e))
  } finally {
    busy.value = false
  }
}
async function suite() {
  if (busy.value) return
  const token = revision
  busy.value = true
  reports.value = []
  const steps: PipelineRequest[] = []
  if (expression.value) steps.push({ kind: 'expression', id: expression.value })
  if (motions.value.length) steps.push(motionRequest())
  steps.push({ kind: 'tracking', x: 0.75, y: 0.25 }, perform())
  for (const area of info.value?.hitAreas ?? []) steps.push({ kind: 'area', id: area.id, settings })
  try {
    for (const step of steps) {
      if (token !== revision) break
      await test(step, false)
      await new Promise(resolve => setTimeout(resolve, 450))
    }
  } catch (e) {
    message.error(String(e))
  } finally {
    busy.value = false
  }
}
</script>
<style scoped>
.summary,
header,
.result,
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.summary {
  padding: 14px 18px;
  border-radius: 14px;
  background: var(--settings-bg-surface);
  font-size: 14px;
}
.summary span,
small {
  color: var(--color-text-secondary);
  font-size: 13px;
}
.row,
.results {
  margin: 16px 0;
}
.result {
  padding: 10px 0;
  border-bottom: 1px solid var(--settings-border);
}
.result span {
  flex: 1;
}
</style>
