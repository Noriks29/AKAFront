<script setup>
import { ref, onMounted, inject} from 'vue'
import { useConfirm } from "primevue/useconfirm";
const confirm = useConfirm();
import { useRouter } from 'vue-router'
const router = useRouter()
import { wpService } from '@requests/Main/wp.service'
import { useWorkspaceStore } from '@stores/WorkspaceData';
const wpStore = useWorkspaceStore()
const toast = inject('toast')

const modellingStatus = ref(false)
const WorkspaceView = ref(false)
let SelectWpId = null


const form = ref({name:''})
const CreateWp = async () =>{ // переделать 
  if(!form.value.name){
    toast.warn('Заполните все поля!')
    return
  }
  let data = await wpService.CreateWp(form.value.name) || null
  if(data){
    wpStore.wplist.push(data)
    toast.success('Проект добавлен')
    form.value = {name: ''}
  }
}


const confirm2 = (event) => {
    confirm.require({
        target: event.currentTarget,
        message: 'Вы уверены что хотите выйти?',
        icon: 'pi pi-info-circle',
        rejectProps: {label: 'Отмена',severity: 'secondary',outlined: true},
        acceptProps: { label: 'Выйти',severity: 'danger'},
        accept: () => {
            mainService.logOut()
            router.push('/')
        },
    });
};
let SelectComponent = null
const ChangeSelectComponent = (component) =>{
  if(wpStore.selectComponent == component){
    wpStore.selectComponent = null
    router.push('/main')
    return
  }
  wpStore.selectComponent = component
  router.push(`/main/${component}`)
}
function onThemeToggler() {
    const root = document.getElementsByTagName('html')[0];
    root.classList.toggle('p-dark');
}

import { MainService } from '@services/process/Main/main.service';
const mainService = new MainService()

const SelectWorkspace = async (id) =>{
  let status = await mainService.initGlobaldata(id)
  if(status){
    WorkspaceView.value = false
  }
  else{
    toast.error('Проект не выбран!')
    SelectWpId = null
  }
}
const HideSelectWp = () =>{
  if(!SelectWpId){
    WorkspaceView.value = true
    toast.warn('Проект не выбран!')
  }
}
let wpList = []
onMounted(async () => {
  let wpdata = await mainService.getWpList() || []
  wpList = wpdata
  console.log('wpList', wpList)
  WorkspaceView.value = true
})
</script>

<template>
  <Dialog v-model:visible="WorkspaceView" header="Выбор проекта" :style="{ width: '25rem' }" 
    position="topleft" :modal="true" :draggable="false" @hide="HideSelectWp">
    <div>
      <p>Создание проекта</p>
      <div style="display: flex;">
        <FloatLabel variant="on">
                <label for="name">Название</label>
                <InputText id="name" v-model="form.name" type="text"/>
        </FloatLabel>
        <Button icon="pi pi-plus" severity="success" variant="outlined" @click="CreateWp"/>
      </div>
    </div>
    <DataTable :showHeaders="false" :value="wpList">
      <Column>
        <template #body="slotProps">
          <RadioButton 
            v-model="SelectWpId"
            @change="SelectWorkspace($event.target.value)" 
            :value="slotProps.data.id" 
            name="wpSelect"
          />
        </template>
      </Column>    
    <Column field="id"></Column>
        <Column field="name"></Column>
        <Column>
          <template #body="slotProps">
              <Button icon="pi pi-trash" severity="danger"  size="small" variant="outlined"v-tooltip="'Удалить'"
              @click="toast.warn('Не готово')"/>
          </template>
        </Column>
        <template #empty>
          <div class="text-center py-6"><p class="text-600">Проекты не найдены</p></div>
        </template>
      </DataTable>
</Dialog>
<div class="CardContainer">
  <Card class="CardMenu">
    <template #title>Развитие АКА {{ SelectWpId }}</template>
    <template #content>
      <section>
        <section class="ButtonControlProject">
          <Button @click="toast.warn('Не готово')" icon="pi pi-times" severity="danger"  size="small" variant="outlined" :disabled="false"/><!--Сброс проекта-->
          <Button icon="pi pi-bars" severity="contrast"  size="small" variant="outlined"  @click="WorkspaceView = !WorkspaceView"/><!--Сменить проект-->
          <Button @click="toast.warn('Не готово')" icon="pi pi-download"  severity="success" variant="outlined" size="small"  :disabled="false"/><!--сохранить копию локально-->
          <Button @click="toast.warn('Не готово')" icon="pi pi-upload" severity="info" variant="outlined" size="small"  :disabled="false"/><!--загрузить проект-->
          <Button icon="pi pi-map" severity="help" :variant="wpStore.mapShow? '':'outlined'" size="small"  :disabled="false" @click="wpStore.mapShow = !wpStore.mapShow"/><!--Карта-->
        </section>
        <section class="ButtonControlPages">
          <Button :label="'Горизонт моделлирования'" variant="text" :severity="wpStore.selectComponent=='time'? '':'secondary'" @click="toast.warn('Не готово')"/>
          <Button :label="'Орбитальная группировка'" variant="text" :severity="wpStore.selectComponent=='sat'? '':'secondary'" @click="ChangeSelectComponent('sat')"/>
          <Button :label="'Заявки / Каталог'"        variant="text" :severity="wpStore.selectComponent=='Target'? '':'secondary'" @click="toast.warn('Не готово')"/>
        </section>
        <section class="ButtonControlModelling">
          <ButtonGroup>
            <Button :label="'Полётное задание'"     variant="outlined" severity="secondary" :disabled="true" class="ButtonRezulModelling" @click="toast.warn('Не готово')"/>
            <Button :icon="modellingStatus?'pi pi-times':'pi pi-caret-right'" :severity="modellingStatus?'danger':'success'" 
              @click="modellingStatus = !modellingStatus"
            />
          </ButtonGroup>
        </section>
      </section>
      <section class="UserControl">
        <Button icon="pi pi-sun" severity="secondary"  size="small" @click="onThemeToggler()"/>
        <Button icon="pi pi-sign-out" variant="text" size="small" severity="danger" @click="confirm2"/>
      </section>
    </template>
  </Card>
</div>
</template>

<style>
.CardContainer{
  height: 100%;
  width: fit-content;
  min-width: fit-content;
}
.CardMenu{
  height: 100%;
}
.CardMenu .ButtonControlPages{
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
}
.CardMenu .p-card-body{
  padding: 5px;
  height: 100%;
  max-width: 230px;
}
.CardMenu .p-card-content{
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  display: flex;
}
.ButtonControlProject{
  padding: 5px 5px;
  border-top: 1px solid gray;
  display: flex;
  justify-content: space-between;
}
.ButtonControlPages .p-button-text{
  padding: 10px 5px 10px 2px;
  justify-content: space-between;
  margin: 0px 0px 5px 5px;
}
.ButtonControlModelling{
  margin-top: 20px;
}
.ButtonControlModelling .p-buttongroup{
  width: 100%;
}
.ButtonControlModelling .ButtonRezulModelling{
  padding-left: 5px;
  margin: 0px 0px 5px 5px;
  flex: 1;
  justify-content: space-between;
}
.UserControl{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
