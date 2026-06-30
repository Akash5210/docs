<template>
  <h1>CRUD app</h1>
  <p>Using Vue</p>
  <form>
    <input v-model="person.name" placeholder="Name" />
    <input v-model="person.age" placeholder="Age" />
    <input v-model="person.isIndian" placeholder="Is Indian" />
    <button @click.prevent = "addPerson">{{buttonStatus}}</button>
    <button type="reset">Reset</button>
  </form>
  <table border>
    <thead>
      <tr>
        <th>Name</th>
        <th>Age</th>
        <th>Is Indian</th>
        <th>Edit/Delete</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(person,indexP) in persons">
        <td v-for="(colmns, indexC) in person">{{colmns}}</td>
        <td>
          <button @click="editRecord(indexP)"> Edit </button>
          <button @click="removeRecord(indexP)"> Delete </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script setup>
import { ref } from 'vue'

const person = ref({name:"", age:"", isIndian: ""})
const buttonStatus = ref('Add Person')
const modificationIndex = ref(0);
const persons = ref([
  {name: "akash", age: 24, isIndian: true},
  {name: "aman", age: 25, isIndian: true},
  {name: "vivek", age: 14, isIndian: false},
  {name: "pushpa", age: 34, isIndian: true},
])

const addPerson = ()=> {
  if(person.value.name == "" || person.value.age <= 0 || person.value.isIndian == "" )
    return ;
  
  console.log(person.value);
  if(buttonStatus.value === "Add Person"){
    persons.value.push(person.value);
  } else {
    persons.value.splice(modificationIndex.value, 1, person.value);
    buttonStatus.value = "Add Person"

  }
  person.value = {name:"", age:"", isIndian: ""}
}
const editRecord = (indexP)=> {
  person.value = {...persons.value[indexP]}
  buttonStatus.value = "Confirm Changes"
  modificationIndex.value = indexP;
}
const removeRecord = (indexP)=> {
  persons.value.splice(indexP, 1);
  console.log("Removed one record");
}
</script>

