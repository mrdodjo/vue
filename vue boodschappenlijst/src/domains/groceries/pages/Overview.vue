<template>
    <h2>Overview</h2>
    <GroceriesTable></GroceriesTable>
</template>

<script setup>
import GroceriesTable from '../components/GroceriesTable.vue';
import {getAllGroceries} from '../store.js';
</script>
