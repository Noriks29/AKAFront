<script setup>
import { ref, onMounted, inject, watch} from 'vue'
import { useWorkspaceStore } from '@stores/WorkspaceData';
const wpStore = useWorkspaceStore()
import { satService } from '@requests/Main/sat.service'
const toast = inject('toast')
onMounted(async () => {
  console.log(wpStore.sat)
})
const TableInfo = ref({mode: 0,
  param:[
    {name:'semiMajorAxis', header:'Большая полуось', type:'number', digits: 5},
    {name:'eccentricity', header:'Эксцентриситет', type:'number', digits: 5},
    {name:'inclination', header:'Наклон', type:'number', digits: 5},
    {name:'raan', header:'Долгота восходящего угла', type:'number', digits: 5},
    {name:'argPerigee', header:'Аргумент широты перигея', type:'number', digits: 5},
    {name:'trueAnomaly', header:'Истинная аномалия', type:'number', digits: 5},
  ]
})

const AddSat = async () => {
  if(await satService.CreateSat()){
    alert("всё хорошо")
  }
}
const SaveSat = async () => {
  let data = await satService.PutSat(selectSatData.value)
  console.log(data)
}
const DeleteSat = async () => {
  let process = await satService.DeleteSat(selectSat.value)
}
const selectSatData = ref(null)
const ChangeSelectSat = (id) => {
  selectSatData.value = wpStore.sat.filter(sat => { console.log(sat); return sat.id == id})[0]
}
const AddReactionWheels = () => {
  selectSatData.value.config.reactionWheels.push({axisX: 0, axisY: 0, axisZ: 0, id: "new", maxAngularMomentum: 0, maxTorque: 0})

}
const AddStarSensors = () => {
  selectSatData.value.config.starSensors.push({angleErrorX: 0,angleErrorY: 0,angleErrorZ: 0,id: "new",measurementCycle: 0,orientationX: 0,orientationY: 0,orientationZ: 0})

}
const AddAngularRateSensors = () => {
  selectSatData.value.config.angularRateSensors.push(
    {biasInterval: 0,biasStability: 0,id: "string_value",measurementCycle: 0,noise: 0,orientationX: 0,orientationY: 0,orientationZ: 0,randomWalk: 0,scaleFactor: 0})
}

import Select from 'primevue/select';
const selectSat = ref(null)
import Fieldset from 'primevue/fieldset';
watch(selectSat, (newValue, oldValue) =>{
  console.log(oldValue, newValue)
  ChangeSelectSat(newValue)
})

const imagingSensor = [{name: "ОЭС", value: 'OES'}, {name: "РЛС", value:"RLS"},{name: "РТС", value:"RTS"}]
</script>

<template>
<Toolbar>
    <template #start>
        <Select v-model="selectSat" :options="wpStore.sat" optionLabel="name" optionValue="id"/>
        <Button icon="pi pi-save" severity="success"  variant="outlined" size="small" @click="SaveSat"/>
        <Button icon="pi pi-plus" severity="success"  text size="small" @click="AddSat"/>
        <Button icon="pi pi-trash" severity="danger"  text size="small" @click="DeleteSat"/>
    </template>
    <template #end></template>
</Toolbar>

<section v-if="selectSatData" class="">
<Fieldset legend="Вспомогательная информация">
  <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputText v-model="selectSatData.id" size="small" style="width: 100%;" disabled/>
        <label>Идентификатор</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputText v-model="selectSatData.name" size="small" style="width: 100%;"/>
        <label>Название</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputText v-model="selectSatData.createdAt" size="small" style="width: 100%;" disabled/>
        <label>Дата создания</label>
      </FloatLabel>
    </div>
</Fieldset>

<Fieldset legend="Орбитальное построение">
    <div v-for="data,index in TableInfo.param" :key="index" class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.orbit[data.name]" :maxFractionDigits="data.digits" size="small" style="width: 100%;"/>
        <label :for="'input_'+index">{{data.header}}</label>
      </FloatLabel>
    </div>
</Fieldset>

<Fieldset legend="Съёмочное оборудование">
    <div class="fieldsetDiv">
      <Select v-model="selectSatData.config.imagingSensor.type" :options="imagingSensor" optionLabel="name" optionValue="value"/>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.imagingSensor.afarBeamControlPitch" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>afarBeamControlPitch</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.imagingSensor.afarBeamControlRoll" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>afarBeamControlRoll</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.imagingSensor.fieldOfView" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>fieldOfView</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.imagingSensor.maxAllowedShootingAngle" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>maxAllowedShootingAngle</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.imagingSensor.shootingAngleRangeMax" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>shootingAngleRangeMax</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.imagingSensor.shootingAngleRangeMin" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>shootingAngleRangeMin</label>
      </FloatLabel>
    </div>
</Fieldset>

<Fieldset legend="Параметры">
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.mass" :maxFractionDigits="1" size="small" style="width: 100%;"/>
        <label>Масса</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.agile.acceleration" :maxFractionDigits="3" size="small" style="width: 100%;"/>
        <label>Ускорение/замедление</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.agile.speed" :maxFractionDigits="3" size="small" style="width: 100%;"/>
        <label>Скорость</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv">
      <FloatLabel variant="on">
        <InputNumber  v-model="selectSatData.config.agile.stabilizationTime" :maxFractionDigits="2" size="small" style="width: 100%;"/>
        <label>Время стабилизации</label>
      </FloatLabel>
    </div>
    <div class="fieldsetDiv" style="display: flex;">
      <p>Тензор инерции</p>
      <table>
        <tr v-for="rdata, rindex in selectSatData.config.inertiaTensor" :key="rindex">
          <td><InputNumber  v-model="rdata[0]" :maxFractionDigits="2" size="small" style="width: 100%;"/></td>
          <td><InputNumber  v-model="rdata[1]" :maxFractionDigits="2" size="small" style="width: 100%;"/></td>
          <td><InputNumber  v-model="rdata[2]" :maxFractionDigits="2" size="small" style="width: 100%;"/></td>
        </tr>
      </table>
    </div>
</Fieldset>

<Fieldset legend="Маховики">
<div v-for="data, index in selectSatData.config.reactionWheels" :key="index" class="fieldsetElementList" style="align-items: center;">
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputText  v-model="data.id" size="small" style="width: 100%;"/>
      <label>ID</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.maxTorque" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Max Управляющий момент</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.maxAngularMomentum" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Max Кинетический момент</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv" style="display: flex;flex-direction: column;">
    <p>Ориентация вектора маховика</p>
    <div style="display: flex;gap: 10px;justify-content: center;">
      <InputNumber  v-model="data.axisX" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.axisY" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.axisZ" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
    </div>
  </div>
</div>
<div>
  <Button icon="pi pi-plus" severity="success" label="Добавить"  text size="small" @click="AddReactionWheels"/>
</div>
</Fieldset>

<Fieldset legend="Звёздные датчики">
<div v-for="data, index in selectSatData.config.starSensors" :key="index" class="fieldsetElementList" style="align-items: center;">
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputText  v-model="data.id" size="small" style="width: 100%;"/>
      <label>ID</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.measurementCycle" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Такт измерения</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv" style="display: flex;flex-direction: column;">
    <p>Ориентация вектора измерения</p>
    <div style="display: flex;gap: 10px;justify-content: center;">
      <InputNumber  v-model="data.orientationX" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.orientationY" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.orientationZ" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
    </div>
  </div>
  <div class="fieldsetDiv" style="display: flex;flex-direction: column;">
    <p>Погрешности измерений</p>
    <div style="display: flex;gap: 10px;justify-content: center;">
      <InputNumber  v-model="data.angleErrorX" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.angleErrorY" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.angleErrorZ" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
    </div>
  </div>
</div>
<div>
  <Button icon="pi pi-plus" severity="success" label="Добавить"  text size="small" @click="AddStarSensors"/>
</div>
</Fieldset>

<Fieldset legend="Датчики угловой скорости">
<div v-for="data, index in selectSatData.config.angularRateSensors" :key="index" class="fieldsetElementList" style="align-items: center;">
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputText  v-model="data.id" size="small" style="width: 100%;"/>
      <label>ID</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.scaleFactor" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Масштабный коэффициент</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.randomWalk" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Случайное блуждание угла</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.biasStability" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Стабильность смещения</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.noise" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Шум </label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv">
    <FloatLabel variant="on">
      <InputNumber  v-model="data.measurementCycle" :maxFractionDigits="1" size="small" style="width: 100%;"/>
      <label>Такт измерения</label>
    </FloatLabel>
  </div>
  <div class="fieldsetDiv" style="display: flex;flex-direction: column;">
    <p>Ориентация вектора измерения</p>
    <div style="display: flex;gap: 10px;justify-content: center;">
      <InputNumber  v-model="data.orientationX" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.orientationY" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
      <InputNumber  v-model="data.orientationZ" :maxFractionDigits="2" size="small" style="flex: 1;" class="smallInput"/>
    </div>
  </div>
</div>
<div>
  <Button icon="pi pi-plus" severity="success" label="Добавить"  text size="small" @click="AddAngularRateSensors"/>
</div>
</Fieldset>

</section>
</template>

<style>

.fieldsetDiv{
  flex: 1;
}


.p-fieldset{
  margin: 5px 10px !important;
}
.p-fieldset .p-fieldset-content{
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}
.fieldsetGroupe{
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.fieldsetElementList{
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  width: 100%;
  border-bottom: 1px solid var(--p-fieldset-border-color);
}
.smallInput input{
  width: 50px;
}
</style>
