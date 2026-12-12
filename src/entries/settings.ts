import {
  create,
  NAlert,
  NButton,
  NCard,
  NDataTable,
  NDatePicker,
  NDropdown,
  NEmpty,
  NForm,
  NFormItem,
  NImage,
  NInput,
  NInputNumber,
  NModal,
  NPagination,
  NRadio,
  NRadioButton,
  NRadioGroup,
  NSelect,
  NSkeleton,
  NSlider,
  NSpace,
  NSpin,
  NSwitch,
  NTag,
  NTooltip
} from 'naive-ui'
import SettingsWindow from '@/windows/Settings.vue'
import { mountWindowApp } from '@/bootstrap/windowApp'

void mountWindowApp({
  ui: create({
    components: [
      NAlert,
      NButton,
      NCard,
      NDataTable,
      NDatePicker,
      NDropdown,
      NEmpty,
      NForm,
      NFormItem,
      NImage,
      NInput,
      NInputNumber,
      NModal,
      NPagination,
      NRadio,
      NRadioButton,
      NRadioGroup,
      NSelect,
      NSkeleton,
      NSlider,
      NSpace,
      NSpin,
      NSwitch,
      NTag,
      NTooltip
    ]
  }),
  component: SettingsWindow,
  windowKind: 'settings'
})
