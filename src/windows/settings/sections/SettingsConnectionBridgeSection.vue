<template>
  <SettingsPageScaffold>
    <template #headerExtra
      ><div role="status" class="state" :class="{ online: isConnected }">
        {{
          !isConnected && !token.trim() ? $t('settings.sidebar.disconnected') : connectionStatusText
        }}
      </div></template
    >
    <SettingsSubsection :title="$t('settings.connection.bridge.endpoint')">
      <template #actions>
        <n-button text size="small" :disabled="!serverUrl" @click="copyServerUrl"
          ><template #icon><Copy :size="15" /></template
          >{{ $t('settings.connection.bridge.copyUrl') }}</n-button
        >
      </template>
      <n-form label-placement="top" :show-feedback="false" class="credentials">
        <n-form-item :label="$t('settings.connection.bridge.serverUrl')">
          <n-input v-model:value="serverUrl" placeholder="ws://127.0.0.1:9090/astrbot/live2d" />
        </n-form-item>
        <n-form-item :label="$t('settings.connection.bridge.token')">
          <n-input
            v-model:value="token"
            type="password"
            show-password-on="click"
            :placeholder="$t('settings.connection.bridge.tokenPlaceholder')"
          />
        </n-form-item>
      </n-form>
    </SettingsSubsection>
    <details
      class="settings-section resource-panel"
      :open="showResources"
      @toggle="showResources = ($event.target as HTMLDetailsElement).open"
    >
      <summary>
        <span>{{ $t('settings.connection.bridge.resourceService') }}</span
        ><ChevronDown :size="17" />
      </summary>
      <p>{{ $t('settings.connection.bridge.resourceHelp') }}</p>
      <n-form label-placement="top" :show-feedback="false" class="resources">
        <n-form-item :label="$t('settings.connection.bridge.resourceServerUrl')">
          <n-input
            v-model:value="resourceServerUrl"
            :placeholder="$t('settings.connection.bridge.resourceServerUrlPlaceholder')"
          />
        </n-form-item>
        <n-form-item :label="$t('settings.connection.bridge.resourcePath')">
          <n-input
            v-model:value="resourceServerPath"
            :placeholder="$t('settings.connection.bridge.resourcePathPlaceholder')"
          />
        </n-form-item>
        <n-form-item :label="$t('settings.connection.bridge.resourceToken')">
          <n-input
            v-model:value="resourceAccessToken"
            type="password"
            show-password-on="click"
            :placeholder="$t('settings.connection.bridge.resourceTokenPlaceholder')"
          />
        </n-form-item>
      </n-form>
    </details>
    <footer class="bridge-actions">
      <span
        v-if="hasUnsavedConnectionSettings || token.trim()"
        class="change"
        :class="{ dirty: hasUnsavedConnectionSettings }"
        ><component :is="hasUnsavedConnectionSettings ? CircleDot : CheckCircle2" :size="15" />{{
          hasUnsavedConnectionSettings
            ? $t('settings.connection.bridge.unsaved')
            : $t('settings.connection.bridge.saved')
        }}</span
      >
      <span v-else class="change"></span>
      <n-button
        v-if="canDisconnect"
        :disabled="savingConnectionSettings"
        @click="handleDisconnect"
        >{{ $t('settings.connection.bridge.disconnect') }}</n-button
      >
      <n-button
        :disabled="!hasUnsavedConnectionSettings || savingConnectionSettings"
        @click="handleSaveConnectionSettings"
        >{{ $t('settings.connection.bridge.saveConfig') }}</n-button
      >
      <n-button
        v-if="canConnect"
        type="primary"
        :loading="savingConnectionSettings"
        :disabled="!token.trim() || !serverUrl.trim()"
        @click="handleSaveAndConnect"
      >
        <template #icon><PlugZap :size="17" /></template>
        {{
          hasUnsavedConnectionSettings
            ? $t('settings.connection.bridge.saveAndConnect')
            : $t('settings.connection.bridge.connect')
        }}
      </n-button>
    </footer>
  </SettingsPageScaffold>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, Copy, CheckCircle2, CircleDot, PlugZap } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useMessage } from 'naive-ui'
import SettingsPageScaffold from '../shared/SettingsPageScaffold.vue'
import SettingsSubsection from '../shared/SettingsSubsection.vue'
import { useConnectionSettingsDomain } from '../domains/createConnectionSettingsDomain'

const message = useMessage()
const { t } = useI18n()

const {
  canConnect,
  canDisconnect,
  connectionStatusText,

  handleDisconnect,
  handleSaveAndConnect,
  handleSaveConnectionSettings,
  hasUnsavedConnectionSettings,
  isConnected,
  resourceAccessToken,
  resourceServerPath,
  resourceServerUrl,
  savingConnectionSettings,
  serverUrl,
  token
} = useConnectionSettingsDomain()

const showResources = ref(
  Boolean(resourceServerUrl.value || resourceServerPath.value || resourceAccessToken.value)
)
async function copyServerUrl() {
  if (!serverUrl.value) {
    return
  }

  try {
    await navigator.clipboard.writeText(serverUrl.value)
    message.success(t('settings.connection.bridge.copyUrlSuccess'))
  } catch {
    message.error(t('settings.connection.bridge.copyUrlFailed'))
  }
}
</script>

<style scoped>
.resource-panel summary {
  display: flex;
  cursor: pointer;
  justify-content: space-between;
  align-items: center;
  list-style: none;
  font-size: 16px;
  font-weight: 600;
}
.resource-panel[open] svg {
  transform: rotate(180deg);
}
.resource-panel p {
  margin-top: 8px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.state,
.change,
.bridge-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.state {
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;
  overflow-wrap: anywhere;
}
.state::before {
  content: '';
  width: 8px;
  height: 8px;
  background: #e19a49;
  border-radius: 50%;
  box-shadow: 0 0 0 4px #e19a491a;
}
.state.online::before {
  background: #24b487;
  box-shadow: 0 0 0 4px #24b4871a;
}
.credentials,
.resources {
  display: grid;
  gap: 14px 18px;
  margin-top: 16px;
}
.resources {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.resources > :last-child {
  grid-column: 1/-1;
}
.bridge-actions {
  gap: 10px;

  z-index: 2;
  padding: 14px 18px;
  border: 1px solid var(--settings-border);
  background: var(--settings-bg-surface);
  border-radius: 14px;
  box-shadow: var(--settings-shadow);
}
.change {
  font-size: 12px;
  color: var(--color-text-tertiary);
  flex: 1;
  min-width: 130px;
}
.dirty {
  color: var(--color-text-primary);
}
.dirty svg {
  color: #e19a49;
}
</style>
