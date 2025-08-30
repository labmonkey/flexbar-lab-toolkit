<template>
  <v-container>
    <v-container fill-height fluid>
      <v-row>
        <v-col cols="3">
          <p class="text-h6 mt-3">
            Grouping
          </p>
        </v-col>
        <v-col cols="2">
          <v-checkbox
            v-model="modelValue.data.group_enabled"
            label="Enable"
            inline
            hide-details
          ></v-checkbox>
        </v-col>
        <v-col cols="4">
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
        <v-col col="3">
          <p class="text-caption">
              Give the same name to multiple buttons in order to make a group.
              When buttons are in a group then only one can be in 'ON' state.
          </p>
        </v-col>
      </v-row>
    </v-container>

    <v-container fill-height fluid>
      <v-row>
        <v-col cols="3">
          <p class="text-h6 mt-3">
            Periodical Status Check
          </p>
        </v-col>
        <v-col cols="2">
          <v-checkbox
            v-model="modelValue.data.interval_enabled"
            label="Enable"
            inline
            hide-details
          ></v-checkbox>
        </v-col>
        <v-col cols="4">
          <v-text-field
            v-model="modelValue.data.interval_value"
            label="Interval"
            outlined
            type="number"
            prepend-icon="mdi-timer"
            hint="Execute every X milliseconds"
            persistent-hint
            suffix="ms"
            :disabled="!modelValue.data.interval_enabled"
          ></v-text-field>
        </v-col>
        <v-col col="3">
          <p class="text-caption">
              If the button status can change by external events then you can execute the 'status' command periodically in order to show the real status.
          </p>
        </v-col>
      </v-row>
    </v-container>
    <v-divider class="my-4"></v-divider>

    <v-row>
      <v-col>
        <p>
          <strong>Home Path:</strong>&nbsp;<code class="v-code">{{ homePath }}</code>
        </p>
        <p class="text-caption">
          Allows script paths to be executed in any OS by substituting <code class="v-code">$HOME</code>.<br/>
          It can be configured by (in order of precedence):<br/>
          - Setting it in plugin config page<br/>
          - Overriding the system <code class="v-code">LAB_TOOLKIT_SCRIPT_HOME</code> environment variable (requires FlexDesigner to be restarted).<br/>
          - By default it is your System user home path.<br/>
        </p>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-text-field
          v-model="modelValue.data.command_action"
          label="Action Command"
          outlined dense
          hint="The command to be used after button is pressed. For example 'python $HOME/scripts/execute-script.py -color red'"
          persistent-hint
        ></v-text-field>
      </v-col>
      <v-col cols="12">
        <v-text-field
          v-model="modelValue.data.command_status"
          label="Status Command"
          outlined dense
          hint="The command used to check the On/Off state. For example 'python $HOME/scripts/execute-script.py -color red'"
          persistent-hint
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
    },
  },
  methods: {
    async getHomePath() {
      const result = await this.$fd.sendToBackend({
        cid: "com.lab.toolkit.onoffscript",
        action: "getHomePath"
      });
      this.homePath = result;
    }
  },
  data() {
    return {
      homePath: ''
    };
  },
  mounted() {
    this.getHomePath();
  },
  emits: ["update:modelValue"]
};
</script>

<style scoped>

</style>
