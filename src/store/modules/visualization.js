import {defineStore} from 'pinia'

export const useDataStore = defineStore(
    'data', {
      state: () => ({
        Time: [], //时间集合
        depetId: '', //部门
        leave: '', //事故级别
        radio: '' //损害后果
      }),
      actions: {
        //存储起始时间
        updateTime(statrTime, endTime) {
          this.Time = [statrTime, endTime]
        },
        updatedepetId(data) {
          this.depetId = data;
        },
        updateleave(data) {
          this.leave = data;
        },
        updateradio(data) {
          this.radio = data;
        }
      }
    })

export default useDataStore
