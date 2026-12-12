import { create, NButton, NSpace } from 'naive-ui'
import MainWindow from '@/windows/Main.vue'
import { ensureCubismCoreLoaded, mountWindowApp } from '@/bootstrap/windowApp'

void mountWindowApp({
  ui: create({ components: [NButton, NSpace] }),
  component: MainWindow,
  windowKind: 'main',
  beforeMount: ensureCubismCoreLoaded
})
