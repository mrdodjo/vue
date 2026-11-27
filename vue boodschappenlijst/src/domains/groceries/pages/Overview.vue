<template>
    <h2>Overview</h2>
    <button @click="log">log</button>
    {{ getAllGroceries }}
    <GroceriesTable></GroceriesTable>
</template>

<script setup>
import {ref, reactive, computed} from 'vue';
import GroceriesTable from '../components/GroceriesTable.vue';
import {getAllGroceries} from '../store.js';

const log = () => {
    console.log(getAllGroceries.value);
};
</script>
