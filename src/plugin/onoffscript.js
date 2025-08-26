const { exec } = require('child_process');
const common = require('../utils/common');
const { plugin, logger } = require("@eniac/flexdesigner");

class OnOffScript  {

    constructor() {
        this.groups = {};
    }

    getName() {
        return "com.lab.toolkit.onoffscript";
    }
    
    onInit(payload) {
        const keyUid = payload.data.key.uid
        logger.info('Calling onInit inside ' + this.getName(), logger.isDebugEnabled() ? payload : keyUid)

        const serialNumber = payload.serialNumber
        const groupEnabled = payload.data.key.data.group_enabled
        const groupName = payload.data.key.data.group_name

        if (groupEnabled && groupName) {
            if (!this.groups[groupName]) {
                this.groups[groupName] = {};
            }
            this.groups[groupName][keyUid] = payload.data.key
        }

        var commandString = null

        if (common.platform.isWindows() && payload.data.key.data.windows_statusCommand) {
            commandString = payload.data.key.data.windows_statusCommand
        }
        else if (common.platform.isMacos() && payload.data.key.data.mac_statusCommand) {
            commandString = payload.data.key.data.mac_statusCommand
        }
        else if (common.platform.isLinux() && payload.data.key.data.linux_statusCommand) {
            commandString = payload.data.key.data.linux_statusCommand
        }

        if(commandString) {
            const statusName = payload.data.key.data.statusName.trim()
            logger.info("Executing command:", commandString)
            exec(commandString, (error, stdout, stderr) => {
                plugin.setMultiState(serialNumber, payload.data.key, stdout.trim() === statusName ? this.stateOn() : this.stateOff());
            });
        }
    }

    onPress(payload) {
        const keyUid = payload.data.key.uid
        logger.level = 'info'
        logger.info('Calling onPress inside ' + this.getName(), logger.isDebugEnabled() ? payload : keyUid);
        const serialNumber = payload.serialNumber
        const groupEnabled = payload.data.key.data.group_enabled
        const groupName = payload.data.key.data.group_name
        var commandString = null

        if (common.platform.isWindows() && payload.data.key.data.windows_actionCommand) {
            commandString = payload.data.key.data.windows_actionCommand
        }
        else if (common.platform.isMacos() && payload.data.key.data.mac_actionCommand) {
            commandString = payload.data.key.data.mac_actionCommand
        }
        else if (common.platform.isLinux() && payload.data.key.data.linux_actionCommand) {
            commandString = payload.data.key.data.linux_actionCommand
        }

        logger.info("Executing command:", commandString);
        if(commandString) {
            exec(commandString, (error, stdout, stderr) => {
                if (groupEnabled && groupName) {
                    for (const [uid, groupKey] of Object.entries(this.groups[groupName])) {
                        logger.info(uid, keyUid, uid == keyUid)
                        this.setState(serialNumber, groupKey, uid == keyUid ? this.stateOn() : this.stateOff());
                    }
                }
                this.setState(serialNumber, payload.data.key, this.stateOn());
                logger.info("Finished executing command");
            });
        }
    }

    setState(serialNumber, key, state) {
        logger.info("Setting state:", key.uid, state)
        plugin.setMultiState(serialNumber, key, state);
    }
    
    onMessage(payload) {
        const keyUid = payload.data.key.uid
        logger.info('Calling onMessage inside ' + this.getName(), logger.isDebugEnabled() ? payload : keyUid)
    }

    stateOn() {
        return 1;
    }

    stateOff() {
        return 0;
    }
}

module.exports = { OnOffScript };