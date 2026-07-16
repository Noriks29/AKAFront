<script setup>
import { ref, onMounted, inject} from 'vue'
import { useWorkspaceStore } from '@stores/WorkspaceData';
const wpStore = useWorkspaceStore()
import { tarService } from '@requests/Main/target.service'
const toast = inject('toast')

const Addtar = async () => {
  let data = await tarService.AddTar(wpStore.selectWp.id)
  if(!data){
      toast.error("Не удалось добавить цель","Ошибка")
      return
  }
  wpStore.targets = data
}
const Savetar = async (data) => {
  console.log(data)
  let responce = await tarService.UpdateTar(data,wpStore.selectWp.id)
}
const DeleteTar = async (id) => {
  console.log(id)
  toast.error("ждём починки запроса на сервере","Ошибка")
  //let responce = await tarService.DeleteTar(id,wpStore.selectWp.id)
}

onMounted(async () => {
  if(wpStore.targets == null){
    let data = await tarService.GetTar(wpStore.selectWp.id)
    if(!data){
      toast.error("Не удалось получить цели","Данные не обнаружены")
      throw new Error("Ошибка загрузки данных");
    }
    wpStore.targets = data
  }
})

</script>

<template>
<Toolbar>
    <template #start>
        <Button icon="pi pi-save" severity="success"  variant="outlined" size="small" @click=""/>
    </template>
    <template #center></template>
    <template #end>
      <Button icon="pi pi-plus" severity="success"  variant="outlined" size="small" @click="Addtar"/>
    </template>
</Toolbar>
<div class="ComponenOG" v-if="wpStore.targets">
  <DataTable :value="wpStore.targets" tableStyle="min-width: 50rem" size="small">
      <Column field="name" header="Название"><template #body="slotProps">
            <InputText v-model="slotProps.data.name" size="small" @change="Savetar(slotProps.data)"/>
      </template></Column>
      <Column field="latitude" header="Широта"><template #body="slotProps">
            <InputNumber v-model="slotProps.data.latitude" :maxFractionDigits="5" size="small" @change="Savetar(slotProps.data)"/>
      </template></Column>
      <Column field="longitude" header="Долгота"><template #body="slotProps">
            <InputNumber v-model="slotProps.data.longitude" :maxFractionDigits="5" size="small" @change="Savetar(slotProps.data)"/>
      </template></Column>
      <Column><template #body="slotProps">
            <Button icon="pi pi-trash" severity="danger"  variant="outlined" size="small" @click="DeleteTar(slotProps.data.id)" />
      </template></Column>
  </DataTable>
  {{ wpStore.targets}}
</div>
</template>

<style>
.ComponenOG{
  margin: 2px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-evenly;
}

</style>
