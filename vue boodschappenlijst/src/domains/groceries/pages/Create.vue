<template>
    <h2>Create</h2>
    <GroceryForm :grocery="grocery" @submit="data => addGrocery(data)" />
</template>

<script setup>
import {ref} from 'vue';
import GroceryForm from '../components/GroceryForm.vue';
import {addGrocery} from '../store.js';
import {idSetter} from '../store';

const grocery = {product: '', price: 0, amount: 0, id: 'x'};
</script>
//idsetter werkend krijgen
