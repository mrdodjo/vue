<template>
    <h2>Edit</h2>
    <GroceryForm :grocery="grocery.value" @submit="editedGrocery" />
</template>

<script setup>
import {computed} from 'vue';
import {getGroceryById, updateGrocery} from '../store';
import {useRoute} from 'vue-router';
import GroceryForm from '../components/GroceryForm.vue';

const route = useRoute();

const grocery = computed(() => getGroceryById(route.params.id));

const editedGrocery = data => {
    updateGrocery(route.params.id, data);
};
</script>
