<script setup>
import DatePicker from 'primevue/datepicker';
import { ref, onMounted } from 'vue'
import { useWorkspaceStore } from '@stores/WorkspaceData';
//import { storeToRefs } from 'pinia'
const wpStore = useWorkspaceStore()
const data = ref({startM: 0, endM:0, startTime: 0})
onMounted(async () => {

})

</script>

<template>
  <Toolbar>
    <template #start>
        <Button icon="pi pi-save" severity="success"  variant="outlined" size="small"/>
    </template>
    <template #center>В РАЗРАБОТКЕ!</template>
    <template #end></template>
</Toolbar>
<div class="ComponentSettingsTime">
  <div class="FloatLabelDiv"><FloatLabel variant="on">
      <label for="startTime">Старт</label>
      <DatePicker id="startTime" v-model="data.startTime" showTime hourFormat="24" fluid />
  </FloatLabel></div>
  <div class="FloatLabelDiv"><FloatLabel variant="on">
      <label for="startM">Старт моделлирования</label>
      <DatePicker id="startM" v-model="data.startM" showTime hourFormat="24" fluid />
  </FloatLabel></div>
  <div class="FloatLabelDiv"><FloatLabel variant="on">
      <label for="endM">Конец моделлирования</label>
      <DatePicker id="endM" v-model="data.endM" showTime hourFormat="24" fluid />
  </FloatLabel></div>
</div>
{{ data }}
</template>

<style>
.ComponentSettingsTime{
  margin: 15px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-evenly;
}
.FloatLabelDiv{
  margin: 5px;
  flex: 1;
}
</style>
