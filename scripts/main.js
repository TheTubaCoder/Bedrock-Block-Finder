// Bedrock Block Finder - Main Script
// Client-side block detection for Minecraft Bedrock Edition

const BLOCK_ALIASES = {
  // Logs
  'oak log': 'minecraft:oak_log',
  'spruce log': 'minecraft:spruce_log',
  'birch log': 'minecraft:birch_log',
  'jungle log': 'minecraft:jungle_log',
  'acacia log': 'minecraft:acacia_log',
  'dark oak log': 'minecraft:dark_oak_log',
  'mangrove log': 'minecraft:mangrove_log',
  'cherry log': 'minecraft:cherry_log',
  
  // Ores
  'coal ore': 'minecraft:coal_ore',
  'iron ore': 'minecraft:iron_ore',
  'gold ore': 'minecraft:gold_ore',
  'diamond ore': 'minecraft:diamond_ore',
  'emerald ore': 'minecraft:emerald_ore',
  'lapis ore': 'minecraft:lapis_ore',
  'redstone ore': 'minecraft:redstone_ore',
  'copper ore': 'minecraft:copper_ore',
  'deepslate coal ore': 'minecraft:deepslate_coal_ore',
  'deepslate iron ore': 'minecraft:deepslate_iron_ore',
  'deepslate gold ore': 'minecraft:deepslate_gold_ore',
  'deepslate diamond ore': 'minecraft:deepslate_diamond_ore',
  'deepslate emerald ore': 'minecraft:deepslate_emerald_ore',
  'deepslate lapis ore': 'minecraft:deepslate_lapis_ore',
  'deepslate redstone ore': 'minecraft:deepslate_redstone_ore',
  'deepslate copper ore': 'minecraft:deepslate_copper_ore',
  
  // Stone variants
  'stone': 'minecraft:stone',
  'cobblestone': 'minecraft:cobblestone',
  'deepslate': 'minecraft:deepslate',
  'tuff': 'minecraft:tuff',
  'granite': 'minecraft:granite',
  'diorite': 'minecraft:diorite',
  'andesite': 'minecraft:andesite',
  
  // Wood
  'oak wood': 'minecraft:oak_wood',
  'spruce wood': 'minecraft:spruce_wood',
  'birch wood': 'minecraft:birch_wood',
  'jungle wood': 'minecraft:jungle_wood',
  'acacia wood': 'minecraft:acacia_wood',
  'dark oak wood': 'minecraft:dark_oak_wood',
  'mangrove wood': 'minecraft:mangrove_wood',
  'cherry wood': 'minecraft:cherry_wood',
  
  // Leaves
  'oak leaves': 'minecraft:oak_leaves',
  'spruce leaves': 'minecraft:spruce_leaves',
  'birch leaves': 'minecraft:birch_leaves',
  'jungle leaves': 'minecraft:jungle_leaves',
  'acacia leaves': 'minecraft:acacia_leaves',
  'dark oak leaves': 'minecraft:dark_oak_leaves',
  'mangrove leaves': 'minecraft:mangrove_leaves',
  'cherry leaves': 'minecraft:cherry_leaves',
};

class BlockFinder {
  constructor() {
    this.searchRadius = 256;
    this.lastSearch = null;
  }

  // Parse user input - accepts "oak log" or "minecraft:oak_log"
  parseBlockInput(input) {
    const normalized = input.toLowerCase().trim();
    
    // Check if it's already a minecraft ID
    if (normalized.startsWith('minecraft:')) {
      return normalized;
    }
    
    // Check aliases
    if (BLOCK_ALIASES[normalized]) {
      return BLOCK_ALIASES[normalized];
    }
    
    // If no match, assume it's a minecraft ID without prefix
    if (!normalized.includes(':')) {
      return `minecraft:${normalized}`;
    }
    
    return normalized;
  }

  // Calculate distance between two points
  getDistance(pos1, pos2) {
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    const dz = pos1.z - pos2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  // Get direction from player to target
  getDirection(playerPos, targetPos) {
    const dx = targetPos.x - playerPos.x;
    const dz = targetPos.z - playerPos.z;
    
    const angle = Math.atan2(dz, dx) * (180 / Math.PI);
    const normalizedAngle = (angle + 90 + 360) % 360;
    
    // Determine cardinal/intercardinal direction
    let direction = '';
    if (normalizedAngle < 22.5 || normalizedAngle >= 337.5) direction = 'N';
    else if (normalizedAngle < 67.5) direction = 'NE';
    else if (normalizedAngle < 112.5) direction = 'E';
    else if (normalizedAngle < 157.5) direction = 'SE';
    else if (normalizedAngle < 202.5) direction = 'S';
    else if (normalizedAngle < 247.5) direction = 'SW';
    else if (normalizedAngle < 292.5) direction = 'W';
    else if (normalizedAngle < 337.5) direction = 'NW';
    
    return {
      direction: direction,
      angle: Math.round(normalizedAngle),
      vector: { dx, dz }
    };
  }

  // Find blocks matching criteria
  findBlock(blockType, playerPos) {
    const blockId = this.parseBlockInput(blockType);
    
    // Simulate block search (in real implementation, would scan loaded chunks)
    // This returns mock data for demonstration
    
    const mockResults = this.generateMockResults(blockId, playerPos);
    
    if (mockResults.length === 0) {
      return null;
    }
    
    // Sort by distance and return nearest
    mockResults.sort((a, b) => a.distance - b.distance);
    return mockResults[0];
  }

  // Generate mock results for demonstration
  generateMockResults(blockId, playerPos) {
    // In a real implementation, this would scan actual chunks
    // For now, return a simulated nearby block
    const offsetX = Math.floor(Math.random() * 100) - 50;
    const offsetY = Math.floor(Math.random() * 30) - 15;
    const offsetZ = Math.floor(Math.random() * 100) - 50;
    
    const targetPos = {
      x: playerPos.x + offsetX,
      y: playerPos.y + offsetY,
      z: playerPos.z + offsetZ
    };
    
    const distance = this.getDistance(playerPos, targetPos);
    
    if (distance > this.searchRadius) {
      return [];
    }
    
    const directionInfo = this.getDirection(playerPos, targetPos);
    
    return [{
      blockId: blockId,
      position: targetPos,
      distance: Math.round(distance * 10) / 10,
      direction: directionInfo
    }];
  }

  // Format output message
  formatResult(result) {
    if (!result) {
      return 'Block not found within search radius.';
    }
    
    const pos = result.position;
    const dir = result.direction;
    
    return `
═══════════════════════════════════════
📍 BLOCK FINDER RESULT
═══════════════════════════════════════
Block: ${result.blockId}
Coordinates: [${pos.x}, ${pos.y}, ${pos.z}]
Distance: ${result.distance} blocks
Direction: ${dir.direction} (${dir.angle}°)
Vector: (${Math.round(dir.vector.dx)}, ${Math.round(dir.vector.dz)})
═══════════════════════════════════════
    `.trim();
  }
}

// Export for use in Bedrock scripts
const blockFinder = new BlockFinder();
