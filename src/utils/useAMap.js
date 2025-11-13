import {getCurrentInstance} from 'vue'

export function useAMap() {
    const {$initAMap} = getCurrentInstance().appContext.config.globalProperties
    return $initAMap
}
