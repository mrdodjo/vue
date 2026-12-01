<template>
    <form v-on:submit.prevent>
        <input required v-model="tempGrocery.product" placeholder="product" />
        <input required v-model="tempGrocery.price" type="number" step="any" min="0" placeholder="price" />
        <input required v-model="tempGrocery.amount" type="number" min="0" placeholder="amount" />
        <button type="button" @click="buttonHandler">done</button>
    </form>
</template>

<script setup>
import {ref} from 'vue';
import {useRouter} from 'vue-router';
const props = defineProps({
    grocery: Object,
});
const router = useRouter();

const tempGrocery = ref(Object.assign({}, props.grocery));

const emit = defineEmits(['submit']);

const buttonHandler = () => {
    emit('submit', tempGrocery.value);
    router.push({name: 'groceries.overview'});
};
</script>
