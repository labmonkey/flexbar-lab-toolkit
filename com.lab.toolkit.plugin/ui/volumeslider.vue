<template>
  <v-container>
    <v-row>
      <v-col cols="4">
        <v-radio-group v-model="selectionType" inline label="Target Type">
          <v-radio label="Device" value="device"></v-radio>
          <v-radio label="App" value="app"></v-radio>
        </v-radio-group>
      </v-col>
      <v-col cols="8">
        <v-select
          v-if="selectionType === 'device'"
          v-model="selectionTarget"
          :items="deviceItems"
          item-title="name"
          item-value="id"
          label="Select a Device"
          outlined
          hide-details
          class="mx-2"
        ></v-select>

        <v-text-field
          v-else-if="selectionType === 'app'"
          v-model="selectionTarget"
          label="Enter App Name"
          outlined
          persistent-hint
          hint="Enter the app's package name, e.g., 'com.spotify.music'"
          class="mx-2"
        ></v-text-field>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  props: {
    modelValue: {
      type: Object,
      required: true,
      // The model structure is now { data: { type: '...', target: '...' } }
      default: () => ({ data: { type: 'device', target: null } })
    },
  },
  emits: ['update:modelValue'],
  data() {
    return {
      deviceItems: []
    };
  },
  computed: {
    // 4. Computed property to manage the selection type (device/app)
    selectionType: {
      get() {
        return this.modelValue.data.type;
      },
      set(newType) {
        // When type changes, we emit an update and reset the target value
        const updatedValue = {
          ...this.modelValue,
          data: {
            ...this.modelValue.data,
            type: newType,
            target: null // Reset target to avoid sending stale data
          }
        };
        this.$emit('update:modelValue', updatedValue);
      }
    },
    // 5. Computed property to manage the actual selected value
    selectionTarget: {
      get() {
        return this.modelValue.data.target;
      },
      set(newTarget) {
        // When the v-select or v-text-field value changes, we emit an update
        const updatedValue = {
          ...this.modelValue,
          data: {
            ...this.modelValue.data,
            target: newTarget
          }
        };
        this.$emit('update:modelValue', updatedValue);
      }
    }
  },
  methods: {
    async getDeviceNames() {
      try {
        this.deviceItems = await this.$fd.sendToBackend({
          cid: "com.lab.toolkit.volumeslider",
          action: "getDeviceNames"
        });
      } catch (error) {
        console.error(`Error fetching device names: ${error.message}`);
      }
    }
  },
  // 6. Fetch devices only when the component is mounted AND the type is 'device'
  mounted() {
    if (this.selectionType === 'device') {
      this.getDeviceNames();
    }
  },
  watch: {
    // 7. Watch for the type changing to 'device' and fetch the list if it's empty
    selectionType(newType) {
      if (newType === 'device' && this.deviceItems.length === 0) {
        this.getDeviceNames();
      }
    }
  }
};
</script>

<style scoped></style>