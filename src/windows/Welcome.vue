<template>
  <main class="welcome window-drag-region">
    <header>
      <Orbit :size="20" /> AstrBot Live2D <b>PRO</b>
      <button class="window-no-drag" type="button" :aria-label="$t('welcome.close')" @click="close">
        <X :size="18" />
      </button>
    </header>
    <section class="sky">
      <StarCompanion class="portrait" />
      <div class="intro">
        <h1>{{ $t('welcome.greeting') }}</h1>
        <p>{{ $t('welcome.subtitle') }}</p>
      </div>
    </section>
    <form class="window-no-drag" @submit.prevent="submit">
      <label for="welcome-name-input">{{ $t('welcome.formTitle') }}</label>
      <div class="field">
        <UserRound :size="18" /><input
          id="welcome-name-input"
          ref="input"
          v-model="name"
          :placeholder="$t('welcome.placeholder')"
          maxlength="20"
          autocomplete="nickname"
          :readonly="busy"
          @input="error = false"
        /><span>{{ name.length }} / 20</span>
      </div>
      <button type="submit" :disabled="busy || !name.trim()">
        {{ busy ? $t('welcome.submitting') : $t('welcome.submit') }} <ArrowRight :size="18" />
      </button>
      <p v-if="error" role="alert">{{ $t('welcome.error') }}</p>
      <p v-else>{{ $t('welcome.enterHint') }}</p>
    </form>
  </main>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowRight, Orbit, UserRound, X } from 'lucide-vue-next'
import StarCompanion from '@/components/StarCompanion.vue'
const input = ref<HTMLInputElement>()
const busy = ref(false)
const name = ref('')
const error = ref(false)
onMounted(() => input.value?.focus())
function close() {
  window.electron.window.closeWelcome()
}
async function submit() {
  const nickname = name.value.trim()
  if (!nickname || busy.value) return
  busy.value = true
  error.value = false
  try {
    const result = await window.electron.user.setUserName(nickname)
    if (result.success) return
  } catch (reason) {
    console.error('[Welcome]', reason)
  }
  busy.value = false
  error.value = true
  input.value?.focus()
}
</script>
<style scoped lang="scss">
.welcome {
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  width: min(460px, 94vw);
  max-height: 96vh;
  overflow: auto;
  border-radius: 28px;
  background: #fdfbff;
  box-shadow: 0 12px 52px #0d14454d;
  color: #192341;
}
header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 16px 20px;
  color: #f5f7ff;
  font-size: 14px;
  font-weight: 600;
}
b {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: #9ae9ff;
}
button {
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  border: 0;
  color: inherit;
  font: inherit;
}
header button {
  margin-left: auto;
  padding: 6px;
  background: transparent;
  border-radius: 50%;
}
header button:hover {
  background: #ffffff24;
}

.sky {
  text-align: center;
  position: relative;
  color: white;
  padding-top: 48px;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 64%, #ae9edc 0%, transparent 56%),
    radial-gradient(ellipse at 95% 40%, #7e5eb6, transparent 50%),
    linear-gradient(145deg, #242047 4%, #433978 54%, #21183e);
}
.sky::before,
.sky::after {
  content: '';
  position: absolute;
  inset: 15% 3% 12%;
  border-radius: 50%;
  border: 1px solid #f9dfff4d;
  transform: rotate(-18deg);
}
.sky::after {
  inset: 12% 10% 4%;
  transform: rotate(20deg);
  border-style: dashed;
  z-index: 0;
}
.portrait {
  width: 95%;
  height: 300px;
  margin: auto;
  z-index: 1;
}
.intro {
  position: absolute;
  inset: auto 0 0;
  z-index: 2;
  padding: 52px 16px 19px;
  background: linear-gradient(transparent, #231a45df 54%, #221941);
}
h1 {
  font-size: 24px;
  line-height: 1.4;
}
.sky p {
  font-size: 14px;
  color: #f4e9ff;
  margin-top: 6px;
}
form {
  padding: 28px 36px 24px;
}
label {
  font-weight: 650;
  font-size: 16px;
}
.field {
  height: 50px;
  border: 1px solid #ced4e5;
  border-radius: 12px;
  display: flex;
  gap: 12px;
  padding: 0 14px;
  align-items: center;
  margin: 12px 0 18px;
  color: #7282a0;
  background: white;
}
.field:focus-within {
  border-color: #6365d7;
  box-shadow: 0 0 0 3px #6969dc1a;
}
.field span {
  font-size: 12px;
}
input {
  flex: 1;
  min-width: 0;
  outline: none;
  font-size: 16px;
  border: none;
  background: none;
  color: #1a2747;
}
input::placeholder {
  color: #8793a8;
}
form button {
  width: 100%;
  height: 46px;
  gap: 8px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  background: linear-gradient(110deg, #6354cc, #9958c2);
  color: white;
}
form button:disabled {
  background: #e8ebf5;
  color: #68758d;
  cursor: default;
}
form button:enabled:hover {
  filter: brightness(1.08);
}
form p {
  text-align: center;
  font-size: 12px;
  color: #697691;
  margin-top: 14px;
}
form p[role='alert'] {
  color: #b62c48;
}
</style>
