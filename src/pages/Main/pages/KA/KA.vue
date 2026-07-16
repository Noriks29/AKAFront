<script setup>



import { ref, onMounted, inject} from 'vue'
import { useWorkspaceStore } from '@stores/WorkspaceData';
const wpStore = useWorkspaceStore()
import { satService } from '@requests/Main/sat.service'
const toast = inject('toast')
onMounted(async () => {
  if(wpStore.sat == null){
    let data = await satService.GetSat(wpStore.selectWp.id)
    if(!data){
      toast.warn("Загружены данные по умолчанию","Данные КА не обнаружены")
      data = satService.GetSatDefault()
    }
    wpStore.sat = data
  }
})
const SaveSat = async () => {
  let data = await satService.SetSat(wpStore.sat, wpStore.selectWp.id)
  console.log(data)
}

</script>

<template>
<Toolbar>
    <template #start>
        <Button icon="pi pi-save" severity="success"  variant="outlined" size="small" @click="SaveSat"/>
    </template>
    <template #center></template>
    <template #end></template>
</Toolbar>
<div class="ComponentSettingsTime">
  <table class="InertiaTensor" v-if="wpStore.sat?.sensors">
    <caption>Тензор инерции</caption>
    <tr v-for="rowD, rowI in wpStore.sat.inertiaTensor" :key="rowI">
      <td><InputNumber v-model="rowD[0]" :inputId="`input_${rowI}_${0}`" :maxFractionDigits="5"/></td>
      <td><InputNumber v-model="rowD[1]" :inputId="`input_${rowI}_${1}`" :maxFractionDigits="5"/></td>
      <td><InputNumber v-model="rowD[2]" :inputId="`input_${rowI}_${2}`" :maxFractionDigits="5"/></td>
    </tr>
  </table>
  <div class="sensorsNoise" v-if="wpStore.sat?.sensors">
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.mass" :inputId="`input_mass`" :maxFractionDigits="5"/>
        <label for="input_mass">Масса</label>
      </FloatLabel>
    </div>
  </div>
  <div v-if="wpStore.sat?.sensors" class="sensorsNoise">
    <p>Погрешности по углу</p>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.angleNoiseX" :inputId="`input_angleNoiseX`" :maxFractionDigits="5"/>
        <label for="input_angleNoiseX">X</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.angleNoiseY" :inputId="`input_angleNoiseY`" :maxFractionDigits="5"/>
        <label for="input_angleNoiseY">Y</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.angleNoiseZ" :inputId="`input_angleNoiseZ`" :maxFractionDigits="5"/>
        <label for="input_angleNoiseZ">Z</label>
      </FloatLabel>
    </div>
  </div>
  <div v-if="wpStore.sat?.sensors" class="sensorsNoise">
    <p>Погрешности по скорости</p>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.scaleFactor" :inputId="`input_scaleFactor`" :maxFractionDigits="5"/>
        <label for="input_scaleFactor">scaleFactor</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.randomWalk" :inputId="`input_randomWalk`" :maxFractionDigits="5"/>
        <label for="input_randomWalk">randomWalk</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.biasStability" :inputId="`input_biasStability`" :maxFractionDigits="5"/>
        <label for="input_biasStability">biasStability</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.biasInterval" :inputId="`input_biasInterval`" :maxFractionDigits="5"/>
        <label for="input_biasInterval">biasInterval</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.sensors.rateNoise" :inputId="`input_rateNoise`" :maxFractionDigits="5"/>
        <label for="input_rateNoise">rateNoise</label>
      </FloatLabel>
    </div>
  </div>
  <div v-if="wpStore.sat?.actuators" class="sensorsNoise">
    <p>Исполнительные устройства / Маховики</p>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.actuators.maxTorque" :inputId="`input_maxTorque`" :maxFractionDigits="5"/>
        <label for="input_maxTorque">maxTorque</label>
      </FloatLabel>
    </div>
    <div>
      <FloatLabel variant="on">
        <InputNumber v-model="wpStore.sat.actuators.maxAngularMomentum" :inputId="`input_maxAngularMomentum`" :maxFractionDigits="5"/>
        <label for="input_maxAngularMomentum">maxAngularMomentum</label>
      </FloatLabel>
    </div>
  </div>
</div>
</template>

<style>
.ComponentSettingsTime{
  margin: 15px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-evenly;
}
.InertiaTensor .p-inputnumber .p-inputtext{
  width: 100px;
}
.sensorsNoise{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    flex-direction: column;
}
.sensorsNoise p{
  margin: 0px;
}
.sensorsNoise div{
  margin: 2px;
}

</style>
