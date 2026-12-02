import {ref, computed} from 'vue';

//state
const groceries = ref([
    {product: 'koekjes', price: 1.2, amount: 1, id: 0},
    {product: 'noten', price: 2.99, amount: 1, id: 1},
    {product: 'broccoli', price: 0.99, amount: 1, id: 2},
    {product: 'rijst', price: 1.0, amount: 1, id: 3},
]);

const getNewId = () => Math.max(...groceries.value.map(item => item.id)) + 1;
//old id setter
// export const idSetter = computed(() => {
//     for (let i = 0; i < groceries.value.length; i++) {
//         groceries.value[i].id = i;
//     }
// });

//getters
export const getAllGroceries = computed(() => groceries.value);
export const getGroceryById = id => computed(() => groceries.value.find(grocery => grocery.id == id));

//actions
export const addGrocery = grocery => groceries.value.push({...grocery, id: getNewId()});
export const updateGrocery = (currentId, grocery) => groceries.value.splice(currentId, 1, grocery);
export const removeGrocery = currentId => groceries.value.splice(currentId, 1);
