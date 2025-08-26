<template>
  <v-container>
    <v-row>
      <v-col cols="4">
        <v-text-field
          v-model="modelValue.data.statusName"
          label="Status Name"
          outlined
          prepend-icon="mdi-list-status"
          hint="The value that should be returned by Status Command in order to treat this button as 'ON'"
          persistent-hint
        ></v-text-field>
      </v-col>
      <v-col cols="2"></v-col>
      <v-col cols="6" class="d-flex align-center">
        <v-checkbox
          v-model="modelValue.data.group_enabled"
          label="Enable Groups"
          inline
          hide-details
        ></v-checkbox>
        <v-text-field
          v-model="modelValue.data.group_name"
          label="Group Name"
          outlined
          prepend-icon="mdi-group"
          hint="Shared name for all buttons in a group."
          persistent-hint
          :disabled="!modelValue.data.group_enabled"
        ></v-text-field>
      </v-col>
    </v-row>

    <v-divider class="my-4"></v-divider>

    <v-row>
      <v-col cols="12" class="d-flex align-center pa-0 pl-3">
        <v-checkbox
          v-model="modelValue.data.windows_enabled"
          hide-details
          class="mt-0 pt-0"
        >
          <template #label>
            <div class="d-flex align-center text-subtitle-1 font-weight-medium">
              <v-icon left class="mr-2">mdi-microsoft-windows</v-icon>
              Windows
            </div>
          </template>
        </v-checkbox>
      </v-col>
    </v-row>
    <v-expand-transition>
      <div v-if="modelValue.data.windows_enabled">
        <v-row class="pl-8 pr-4">
          <v-col cols="12">
            <v-text-field
              v-model="modelValue.data.windows_actionCommand"
              label="Windows Action Command"
              outlined dense
              hint="The command to be used after button is pressed. For example 'python C:/app/execute-script.py -color red'"
              persistent-hint
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
              v-model="modelValue.data.windows_statusCommand"
              label="Windows Status Command"
              outlined dense
              hint="The command used to check the On/Off state. For example 'python C:/app/get-status-script.py'"
              persistent-hint
            ></v-text-field>
          </v-col>
        </v-row>
      </div>
    </v-expand-transition>

    <v-row class="mt-2">
      <v-col cols="12" class="d-flex align-center pa-0 pl-3">
        <v-checkbox
          v-model="modelValue.data.mac_enabled"
          hide-details
          class="mt-0 pt-0"
        >
          <template #label>
            <div class="d-flex align-center text-subtitle-1 font-weight-medium">
              <v-icon left class="mr-2">mdi-apple</v-icon>
              macOS
            </div>
          </template>
        </v-checkbox>
      </v-col>
    </v-row>
    <v-expand-transition>
      <div v-if="modelValue.data.mac_enabled">
        <v-row class="pl-8 pr-4">
          <v-col cols="12">
            <v-text-field
              v-model="modelValue.data.mac_actionCommand"
              label="macOS Action Command"
              outlined dense
              hint="The command to be used after button is pressed. For example 'python /Users/app/execute-script.py -color red'"
              persistent-hint
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
              v-model="modelValue.data.mac_statusCommand"
              label="macOS Status Command"
              outlined dense
              hint="The command used to check the On/Off status. For example 'python /Users/app/get-status-script.py'"
              persistent-hint
            ></v-text-field>
          </v-col>
        </v-row>
      </div>
    </v-expand-transition>

    <v-row class="mt-2">
      <v-col cols="12" class="d-flex align-center pa-0 pl-3">
        <v-checkbox
          v-model="modelValue.data.linux_enabled"
          hide-details
          class="mt-0 pt-0"
        >
          <template #label>
            <div class="d-flex align-center text-subtitle-1 font-weight-medium">
              <v-icon left class="mr-2">mdi-linux</v-icon>
              Linux
            </div>
          </template>
        </v-checkbox>
      </v-col>
    </v-row>
    <v-expand-transition>
      <div v-if="modelValue.data.linux_enabled">
        <v-row class="pl-8 pr-4">
          <v-col cols="12">
            <v-text-field
              v-model="modelValue.data.linux_actionCommand"
              label="Linux Action Command"
              outlined dense
              hint="The command to be used after button is pressed. For example 'python /Users/app/execute-script.py -color red'"
              persistent-hint
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
              v-model="modelValue.data.linux_statusCommand"
              label="Linux Status Command"
              outlined dense
              hint="The command used to check the On/Off status. For example 'python /Users/app/get-status-script.py'"
              persistent-hint
            ></v-text-field>
          </v-col>
        </v-row>
      </div>
    </v-expand-transition>

  </v-container>
</template>

<script>
export default {
  props: {
    modelValue: {
      type: Object,
      required: true,
    },
  },
  emits: ["update:modelValue"],
};
</script>

<style scoped>
/* Optional: Add custom styles if needed */
</style>
