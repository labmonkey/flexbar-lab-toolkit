<template>
  <div class="simple-page">
    <Container
      :get-ghost-parent="getGhostParent"
      :get-child-payload="getChildPayload"
      @drop="onDrop"
      @drop-ready="onDropReady"
      @drop-not-allowed="dropNotAllowed"
    >
      <Draggable v-for="item in items" :key="item.id">
        <div class="draggable-item">
          {{ item.data }}
        </div>
      </Draggable>
    </Container>
  </div>
</template>

<script>
import { Container, Draggable } from 'https://unpkg.com/vue-dndrop@1.3.4/dist/vue-dndrop.esm.js'
export default {
  name: "Simple",

  components: { Container, Draggable },

  data() {
    return {
      items: [{ id: 1, data: "Draggable " + 1 }],
    };
  },
  props: {
    modelValue: {
      type: Object,
      required: true,
    },
  },
  emits: ['update:modelValue'],
  methods: {
    onDrop(dropResult) {
      console.log("drop result ", dropResult);
      // this.items = applyDrag(this.items, dropResult);
    },
    getGhostParent() {
      return document.body;
    },
    onDropReady(dropResult) {
      console.log("drop ready", dropResult);
    },
    dropNotAllowed({ payload, container }) {
      console.log("drop not allowed");
    },
    getChildPayload(index) {
      return this.items[index];
    },
  },
};
</script>