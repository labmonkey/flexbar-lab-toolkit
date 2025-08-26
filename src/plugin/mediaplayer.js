const { plugin, logger } = require("@eniac/flexdesigner");

class MediaPlayer {
    
    constructor() {
    }

    getName() {
        return "com.lab.toolkit.mediaplayer";
    }

    onInit(payload) {
        logger.info('Calling onInit inside ' + this.getName())
    }

    onPress(payload) {
        logger.info('Calling onPress inside ' + this.getName())
    }
    
    onMessage(payload) {
        logger.info('Calling onMessage inside ' + this.getName())
    }
}

module.exports = { MediaPlayer };