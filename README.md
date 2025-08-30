# lab's Toolkit

Plugin with some useful keys for [FlexDesigner and FlexBar](https://eniacelec.com/).

## Installation

### **Prerequisites**

- Node.js 20 or later
- FlexDesigner v1.0.0 or later
- A Flexbar device

## Debug

```
npm run dev
```

## Build & Pack

```
npm run build
npm run plugin:pack --path com.lab.toolkit.plugin
```

## Keys

### On/Off Script Key

This key is designed for situations when you want to show on/off state of something which can be done by executing CLI scripts. This gives you freedom to attach a button to anything.

Features:
1. OS agnostic script paths. One path works on Windows, MacOS and Linux. By default the scripts are relative to User home directory. It can be overriden in plugin settings in FlexDesigner or by `LAB_TOOLKIT_SCRIPT_HOME` ENV variable.
2. Key groups. If you want to have multiple keys to switch between the states where only one can be 'ON'.
3. Periodical status check. If in your use case there are external factors that could change the state of your action then it is possible to periodically run the 'status' script in order to check if button states have to be changed as well.


Consider the following example:

![On/Off keys](onoffkey.png)

I a have a group of 3 keys to switch between my PC audio modes. One to output sound to speakers, one to headphones and last one for both. Only one mode can be active at a time. Clicking on any of these modes will active a button and deactivate all others.
In order to achive this I did 3 things:
- Set group name of all these keys to 'audio'
- Added an 'action' script for each button. The custom python script would change default device to the chosen one.
- Added an 'status' script for each button. The custom python script would indicate if the current status (of system audio device) is the one that button corresponds to.

Now I can freely switch between audio devices with those 3 buttons.