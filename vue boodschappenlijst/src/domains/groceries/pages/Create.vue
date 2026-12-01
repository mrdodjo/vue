<template>
    <h2>Create</h2>
    <GroceryForm :grocery="grocery" @submit="addedGrocery" />
</template>

<script setup>
import GroceryForm from '../components/GroceryForm.vue';
import {addGrocery} from '../store.js';
import {idSetter} from '../store';

const grocery = {product: '', price: 0, amount: 0, id: 'x'};

const addedGrocery = data => {
    addGrocery(data);
    idSetter.value;
};
</script>
//idsetter werkend krijgen
