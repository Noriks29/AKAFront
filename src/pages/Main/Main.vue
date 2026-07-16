<script setup>
import MapComponent from '@components/MapComponent.vue';
import CardMenu from '@components/CardMenu.vue';



import { useWorkspaceStore } from '@stores/WorkspaceData';
const wpStore = useWorkspaceStore()
</script>

<template>
<section class="MainSection">
  <CardMenu />
    <Splitter style="height: 100vh; flex:1;" layout="vertical" ref="splitterRef">
      <SplitterPanel :size="50" :minSize="10" v-if="wpStore.mapShow"><MapComponent /></SplitterPanel>
      <SplitterPanel :size="30" :minSize="10" v-if="wpStore.selectComponent" style="overflow: auto;">
        <router-view />
      </SplitterPanel>
  </Splitter>
  
</section>
</template>

<style>
.MainSection{
  height: 100%;
  display: flex;
}
</style>
