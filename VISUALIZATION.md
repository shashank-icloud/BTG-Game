# Beyond The Galaxy - Game Visualization

## 🎮 Screen Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        HOME SCREEN                          │
│                                                             │
│  ╔═══════════════════════════════════════════════════════╗ │
│  ║         🌌 BEYOND THE GALAXY 🌌                       ║ │
│  ║              X5-OPTUS MISSION                         ║ │
│  ╚═══════════════════════════════════════════════════════╝ │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🌍 Earth is under siege...                         │   │
│  │  🚀 Humanity's last hope: Planet X5-Optus          │   │
│  │  👽 Hostile alien enemies await...                  │   │
│  │  ⚡ Protect the Core, Fight, Build!                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│           [START MISSION] [LEADERBOARD] [INVENTORY]        │
│                                                             │
│        ⚔️ WARRIOR     🔧 BUILDER     ⚡ ENERGISER         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                  CHARACTER SELECTION                        │
│                                                             │
│  ┌───────────────────┐  ┌───────────────────┐  ┌─────────┐│
│  │     ⚔️            │  │     🔧            │  │    ⚡   ││
│  │   WARRIOR         │  │   BUILDER         │  │ENERGISER││
│  │                   │  │                   │  │         ││
│  │ Fight alien       │  │ Build shelters    │  │ Power   ││
│  │ enemies and       │  │ repair core and   │  │ systems ││
│  │ protect team      │  │ gather minerals   │  │ & team  ││
│  │                   │  │                   │  │         ││
│  │ [✓ SELECTED]      │  │ [ SELECT ]        │  │[SELECT] ││
│  └───────────────────┘  └───────────────────┘  └─────────┘│
│                                                             │
│                    [CONFIRM SELECTION]                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    GAMEPLAY SCREEN                          │
│                                                             │
│  Planet X5-OPTUS                    [Commander - Rank 4]    │
│                                                             │
│  ┌──────────────── YOUR STATUS ─────────────────┐          │
│  │ Health:  ████████████░░░░░  85/100            │          │
│  │ Energy:  ██████████████████ 100/100           │          │
│  │                                                │          │
│  │ Level: 4    Points: 850    Minerals: 120      │          │
│  └────────────────────────────────────────────────┘          │
│                                                             │
│  ┌──────────── SPACECRAFT CORE ──────────────┐             │
│  │ Core Integrity: ████████████░░ 750/1000   │             │
│  └────────────────────────────────────────────┘             │
│                                                             │
│  ┌──────────── ⚔️ WARRIOR ACTION ────────────┐             │
│  │                    ⚔️                       │             │
│  │          Engage enemy forces                │             │
│  │                                             │             │
│  │           [ATTACK ALIEN]                    │             │
│  └─────────────────────────────────────────────┘             │
│                                                             │
│  ┌────────── MISSION STATS ──────────┐                     │
│  │ Enemies Eliminated: 12            │                     │
│  └───────────────────────────────────┘                     │
│                                                             │
│         [⚠️ INCOMING METEOROID!]                           │
│         [RETURN TO BASE]                                    │
└─────────────────────────────────────────────────────────────┘
                    ↓              ↓
         ┌──────────┴──────┐      │
         ↓                 ↓      ↓
┌─────────────────┐ ┌──────────────────┐
│  LEADERBOARD    │ │   INVENTORY      │
│                 │ │                  │
│ 🥇 #1 Player1   │ │ ┌──────────────┐ │
│    5000 pts     │ │ │ 🔫 MK-I      │ │
│    ⚔️ 150 kills │ │ │ Plasma Rifle │ │
│                 │ │ │ COMMON       │ │
│ 🥈 #2 Player2   │ │ │ DMG: 25      │ │
│    4500 pts     │ │ │ [EQUIPPED]   │ │
│    🔧 200 built │ │ └──────────────┘ │
│                 │ │                  │
│ 🥉 #3 You       │ │ ┌──────────────┐ │
│    850 pts ✨   │ │ │ ⚔️ Photon    │ │
│    ⚔️ 12 kills  │ │ │ Blade        │ │
│                 │ │ │ EPIC ✨      │ │
│ [BACK TO HOME]  │ │ │ DMG: 60      │ │
└─────────────────┘ │ │ [ SELECT ]   │ │
                    │ └──────────────┘ │
                    │ [BACK TO HOME]   │
                    └──────────────────┘
```

## 🎯 Role Comparison

```
┌────────────┬──────────────┬──────────────┬──────────────┐
│   ROLE     │   WARRIOR    │   BUILDER    │  ENERGISER   │
├────────────┼──────────────┼──────────────┼──────────────┤
│ Icon       │     ⚔️       │     🔧       │     ⚡       │
│ Color      │   Red #f36   │  Teal #0c9   │  Orange #fa0 │
│ Primary    │   Combat     │   Repair     │   Power      │
│ Strength   │   Attack     │   Building   │   Energy     │
│ Points/Act │   +2/dmg     │   +15        │   +10        │
│ Key Stat   │   Attack:15  │   Repair:12  │   Energy:20  │
└────────────┴──────────────┴──────────────┴──────────────┘
```

## 🏆 Progression Path

```
     0 pts ──────► 🎖️  CADET
      ↓
    100 pts ─────► 🎖️  ENSIGN
      ↓
    250 pts ─────► 🎖️  LIEUTENANT
      ↓
    500 pts ─────► 🎖️  COMMANDER
      ↓
   1000 pts ─────► 🎖️  CAPTAIN
      ↓
   2000 pts ─────► 🎖️  MAJOR
      ↓
   4000 pts ─────► 🎖️  COLONEL
      ↓
   8000 pts ─────► 🎖️  GENERAL
      ↓
  15000 pts ─────► 🎖️  MARSHAL
      ↓
  30000 pts ─────► 🏅  LEGEND
```

## ⚔️ Weapon Arsenal (Warriors)

```
┌─────────────────────────────────────────────────────────┐
│                    WEAPON TYPES                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  🔫 PLASMA RIFLE                                        │
│     ├─ MK-I (Common)      : DMG 25  | Range 100        │
│     └─ MK-III (Rare)      : DMG 45  | Range 150        │
│                                                         │
│  ⚔️ LASER SWORD                                         │
│     └─ Photon Blade (Epic): DMG 60  | Range 5          │
│                                                         │
│  🚀 ION CANNON                                          │
│     └─ Zeus (Legendary)   : DMG 150 | Range 200        │
│                                                         │
│  💥 PULSE BLASTER                                       │
│     └─ Rapid (Common)     : DMG 15  | Range 80         │
│                                                         │
│  🛡️ ENERGY SHIELD                                       │
│     └─ Aegis (Epic)       : DEF 100 | Duration 30s     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 🎨 Color Palette

```
┌────────────────── THEME COLORS ──────────────────┐
│                                                  │
│  ████ Background Primary    #0a0e1a             │
│  ████ Background Secondary  #141824             │
│  ████ Background Tertiary   #1a1f2e             │
│                                                  │
│  ████ Neon Cyan            #00f3ff ✨           │
│  ████ Neon Purple          #b366ff ✨           │
│  ████ Neon Pink            #ff00ff ✨           │
│                                                  │
│  ████ Warrior Red          #ff3366              │
│  ████ Builder Teal         #00cc99              │
│  ████ Energiser Orange     #ffaa00              │
│                                                  │
│  ████ Success Green        #00ff88              │
│  ████ Warning Yellow       #ffaa00              │
│  ████ Danger Red           #ff3366              │
│                                                  │
└──────────────────────────────────────────────────┘
```

## 🎯 Core Mechanics

```
┌──────────────────────────────────────────────────────┐
│              CORE HEALTH SYSTEM                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│  1000/1000 ██████████████████████ 100%  ✅ Healthy │
│   750/1000 ███████████████░░░░░░  75%   ✅ Good    │
│   500/1000 ██████████░░░░░░░░░░░  50%   ⚠️  Warning│
│   300/1000 ██████░░░░░░░░░░░░░░░  30%   ⚠️  Critical│
│   100/1000 ███░░░░░░░░░░░░░░░░░░  10%   🆘 Danger  │
│     0/1000 ░░░░░░░░░░░░░░░░░░░░░   0%   💀 Failed  │
│                                                      │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│               ENERGY SYSTEM                          │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Generated by: ⚡ ENERGISERS                        │
│  Used by: All roles for actions                     │
│  Rate: +20 per Energiser action                     │
│  Capacity: 100-150 units                            │
│                                                      │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│            RESOURCE FLOW                             │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Minerals ──► Builder ──► Core Repair               │
│     ↑                                                │
│     └──────── X5-Optus Planet                       │
│                                                      │
│  Energy ──► Energiser ──► All Systems               │
│                              │                       │
│                              ├──► Weapons            │
│                              ├──► Tools              │
│                              └──► Core Orbit         │
│                                                      │
└──────────────────────────────────────────────────────┘
```

## 📊 Stats Dashboard

```
╔════════════════════════════════════════════════════╗
║            PLAYER DASHBOARD                        ║
╠════════════════════════════════════════════════════╣
║                                                    ║
║  👤 Player Name: Commander                         ║
║  🎖️  Rank: Captain (Level 5)                      ║
║  ⭐ Points: 1,250 / 2,000 (to Major)              ║
║                                                    ║
║  ❤️  Health: 85/100  ████████████░░░░              ║
║  ⚡ Energy: 100/100 ████████████████              ║
║                                                    ║
║  💎 Minerals: 120                                  ║
║  🎯 Mission Score: 1,250                           ║
║                                                    ║
║  Role: ⚔️ WARRIOR                                  ║
║  ├─ Attack: 15                                     ║
║  ├─ Defense: 8                                     ║
║  └─ Critical: 15%                                  ║
║                                                    ║
║  📦 Inventory: 3 weapons                           ║
║  🏆 Achievements: 5/20                             ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

---

**Visual Guide Created For**: Quick understanding of game layout and mechanics
