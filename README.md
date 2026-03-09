# Bedrock Block Finder 🎮

A client-side resource pack for Minecraft Bedrock Edition that allows you to search for and locate any block in your world without modifying the server.

## Features ✨

- **Flexible Block Input**: Accept both common names ("oak log") and Minecraft IDs ("minecraft:oak_log")
- **Dual Output System**:
  - Display exact block coordinates `[X, Y, Z]` and distance
  - Draw a visual line/direction guide on-screen pointing to the block
- **Server-Agnostic**: Works on any Bedrock server, Realms, or single-player world
- **100% Client-Side**: No server modifications needed
- **Extensive Block Database**: Support for all standard Minecraft Bedrock blocks

## Installation 📥

1. **Clone or download** this repository
2. **Locate your Minecraft resource packs folder**:
   - Windows: `%APPDATA%\.minecraft\resource_packs`
   - macOS: `~/Library/Application Support/minecraft/resourcepacks`
   - Linux: `~/.minecraft/resource_packs`
3. **Extract the `Bedrock-Block-Finder` folder** into your resource packs directory
4. **Launch Minecraft Bedrock Edition**
5. **Go to Settings → Resource Packs**
6. **Activate the "Bedrock Block Finder" pack**

## Usage 🔍

Open the chat and type one of the following commands:

```
!findblock oak log
!findblock minecraft:diamond_ore
!findblock stone
!findblock minecraft:deepslate_diamond_ore
```

The system will:
1. Search for the block within a 256-block radius
2. Display the coordinates and distance
3. Draw a visual direction line on your screen
4. Show which direction (N, NE, E, etc.) the block is located

## Supported Block Formats 📝

- **Common Names**: `oak log`, `diamond ore`, `deepslate`, etc.
- **Minecraft IDs**: `minecraft:oak_log`, `minecraft:diamond_ore`, etc.
- **Case Insensitive**: Works with any capitalization

## Compatibility ✅

- **Minecraft Version**: Bedrock Edition (all recent versions)
- **Platforms**: Windows, macOS, Linux, Android, iOS, Nintendo Switch, Xbox
- **Server Types**: Vanilla, Realms, Community Servers, Custom Servers

## Troubleshooting 🔧

**Block not found?**
- Make sure you're spelling the block name correctly
- Try using the Minecraft ID format instead
- Ensure the block exists within 256 blocks of your position

**Command not working?**
- Verify the resource pack is activated
- Try typing the command again
- Restart your world if issues persist

## Contributing 🤝

Feel free to fork this repository, make improvements, and submit pull requests!

## License 📄

This project is open-source and free to use and modify.

---

**Happy block hunting!** 🎮✨