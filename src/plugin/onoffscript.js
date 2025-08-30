const { exec } = require("child_process");
const util = require("util");
const execPromise = util.promisify(exec);
const { plugin, logger } = require("@eniac/flexdesigner");
const os = require("os");

logger.level = "info";

class OnOffScript {
  groups = [];
  intervals = {};

  getName() {
    return "com.lab.toolkit.onoffscript";
  }

  async onInit(payload) {
    const key = new OnOffScriptKey(payload.serialNumber, payload.data.key);
    logger.info("Calling onInit inside " + this.getName(), logger.isDebugEnabled() ? payload : key.getUid());

    await this.#getHomePath();

    if (key.isGrouped()) {
      this.#addKeyToGroup(key);
    }

    const command = key.getStatusCommand();
    if (command) {
      this.#stopKeyStatusInterval(key);
      const fullCommand = this.#prepareCommand(command);

      logger.info("Executing command:", fullCommand);
      exec(fullCommand, (error, stdout, stderr) => {
        if (error) {
          logger.debug(`Key '${key.getUid()}' should not be in active state`);
          key.setOffState();
          return;
        } else {
          logger.debug(`Key '${key.getUid()}' should be in active state`);
          key.setOnState();
        }
        this.#startKeyStatusInterval(key);
      });
    }
  }

  async onPress(payload) {
    const key = new OnOffScriptKey(payload.serialNumber, payload.data.key);
    logger.info("Calling onPress inside " + this.getName(), logger.isDebugEnabled() ? payload : key.getUid());

    const command = key.getActionCommand();
    if (command) {
      this.#stopKeyStatusInterval(key);
      const fullCommand = this.#prepareCommand(command);

      try {
        logger.info("Executing command:", fullCommand);
        const { stdout, stderr } = await execPromise(fullCommand);
        if (key.isGrouped()) {
          for (const groupKey of this.groups[key.getGroupName()]) {
            if (groupKey.getUid() == key.getUid()) {
              groupKey.setOnState();
            } else {
              groupKey.setOffState();
            }
          }
        } else {
          key.setOnState();
        }
      } catch (error) {
        if (!key.isGrouped()) {
          key.setOffState();
        }
      } finally {
        this.#startKeyStatusInterval(key);
      }
    }
  }

  async onMessage(payload) {
    logger.info("Calling onMessage inside " + this.getName(), logger.isDebugEnabled() ? payload : "");
    const action = payload.action;
    if (action === "getHomePath") {
      return await this.#getHomePath();
    }
  }

  #addKeyToGroup(key) {
    if (!this.groups[key.getGroupName()]) {
      this.groups[key.getGroupName()] = [];
    }

    const existingIndex = this.groups[key.getGroupName()].findIndex(
      (existingKey) => existingKey.getUid() === key.getUid()
    );
    if (existingIndex !== -1) {
      this.groups[key.getGroupName()][existingIndex] = key;
    } else {
      this.groups[key.getGroupName()].push(key);
    }
  }

  #stopKeyStatusInterval(key) {
    if (!key.isInterval()) {
      return;
    }
    if (this.intervals && this.intervals[key.getUid()] !== undefined) {
      logger.debug(`Stopping interval for '${key.getUid()}'`);
      clearInterval(this.intervals[key.getUid()]);
    }
  }

  #startKeyStatusInterval(key) {
    if (!key.isInterval()) {
      return;
    }
    this.#stopKeyStatusInterval(key);
    logger.debug(`Starting interval for '${key.getUid()}'`);
    const command = this.#prepareCommand(key.getStatusCommand());
    const intervalId = setInterval(() => {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          logger.debug(`Key '${key.getUid()}' should not be in active state`);
          key.setOffState();
          return;
        } else {
          logger.debug(`Key '${key.getUid()}' should be in active state`);
          key.setOnState();
        }
      });
    }, key.getIntervalValue());
    this.intervals[key.getUid()] = intervalId;
  }

  #prepareCommand(command) {
    command = command.replace("$HOME", this.homePath);
    return command;
  }

  async #getHomePath() {
    if (!this.homePath) {
      const config = await plugin.getConfig();
      this.homePath = config?.homePath || process.env.LAB_TOOLKIT_SCRIPT_HOME || os.homedir();
    }
    return this.homePath;
  }
}

class OnOffScriptKey {
  constructor(serialNumber, key) {
    this.serialNumber = serialNumber;
    this.key = key;
  }

  getUid() {
    return this.key.uid;
  }

  getIntervalValue() {
    return this.key.data.interval_value;
  }

  isInterval() {
    return this.key.data.interval_enabled && this.key.data.interval_value;
  }

  isGrouped() {
    return this.key.data.group_enabled && this.key.data.group_name;
  }

  getGroupName() {
    return this.key.data.group_name;
  }

  setOnState() {
    this.#setKeyState(this.key, this.#stateOn());
  }

  setOffState() {
    this.#setKeyState(this.key, this.#stateOff());
  }

  getStatusCommand() {
    return this.key.data.command_status;
  }

  getActionCommand() {
    return this.key.data.command_action;
  }

  #setKeyState(key, state) {
    logger.debug("Setting state:", key.uid, state);
    plugin.setMultiState(this.serialNumber, key, state);
  }

  #stateOn() {
    return 1;
  }

  #stateOff() {
    return 0;
  }
}

module.exports = { OnOffScript };
