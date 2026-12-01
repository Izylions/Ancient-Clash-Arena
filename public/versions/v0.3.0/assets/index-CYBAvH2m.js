(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const ju=JSON.parse(`[{"id":"melee_creep","name":"Melee Creep","title":"Radiant Footman","rarity":"R","role":"tank","range":"melee","powerSpike":"fodder","stats":{"hp":960,"atk":68,"def":34,"spd":95,"critChance":0.06,"critMult":1.5,"energyGain":1},"visual":{"silhouette":"creep_soldier","weapon":"short_blade","aura":"emerald","primary":"#10B981","secondary":"#1E293B","glow":"#34D399","portraitUrl":"./assets/portraits/melee_creep.webp","spriteUrl":"./assets/heroes/melee_creep.webp","modelUrl":"./assets/models/melee_creep.glb"},"skills":[{"id":"mc_shield_bash","name":"Lane Guard Bash","description":"Strikes the front target for 155% ATK and gains a 12% Max HP shield.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"single_enemy","atkMult":1.55,"shieldMaxHpPct":0.12,"vfxId":"shield_bash"},{"id":"mc_armor_drill","name":"Barracks Plating","description":"Passive: +16% Max HP and +15% DEF.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"hpPct":0.16,"defPct":0.15}}],"primaryAttr":"str","dotaAttrs":{"str":20,"agi":14,"int":10,"strGain":2,"agiGain":1.2,"intGain":0.8}},{"id":"ranged_creep","name":"Ranged Creep","title":"Lane Arcanist","rarity":"R","role":"dps","range":"ranged","powerSpike":"fodder","stats":{"hp":650,"atk":88,"def":16,"spd":104,"critChance":0.1,"critMult":1.55,"energyGain":1.05},"visual":{"silhouette":"creep_mage","weapon":"arcane_orb","aura":"slate","primary":"#38BDF8","secondary":"#0F766E","glow":"#6EE7B7","portraitUrl":"./assets/portraits/ranged_creep.webp","spriteUrl":"./assets/heroes/ranged_creep.webp","modelUrl":"./assets/models/ranged_creep.glb"},"skills":[{"id":"rc_mana_bolt","name":"Mana Bolt","description":"Fires an arcane bolt at the lowest HP enemy for 185% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"lowest_hp_enemy","atkMult":1.85,"vfxId":"mana_bolt"},{"id":"rc_focus_aura","name":"Caster Tempo","description":"Passive: +14% ATK and +10% Energy Gain.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"atkPct":0.14,"energyGainPct":0.1}}],"primaryAttr":"int","dotaAttrs":{"str":14,"agi":16,"int":20,"strGain":1.4,"agiGain":1.5,"intGain":2.2}},{"id":"siege_cart","name":"Siege Cart","title":"Iron Ballista","rarity":"R","role":"aoe","range":"ranged","powerSpike":"fodder","stats":{"hp":780,"atk":92,"def":26,"spd":82,"critChance":0.08,"critMult":1.5,"energyGain":0.95},"visual":{"silhouette":"siege_engine","weapon":"catapult","aura":"flame","primary":"#64748B","secondary":"#B45309","glow":"#F59E0B","portraitUrl":"./assets/portraits/siege_cart.webp","spriteUrl":"./assets/heroes/siege_cart.webp","modelUrl":"./assets/models/siege_cart.glb"},"skills":[{"id":"sc_shrapnel_shot","name":"Siege Volley","description":"Launches boulder shots at 3 enemies for 125% ATK each.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"random_enemies","targetCount":3,"atkMult":1.25,"vfxId":"siege_volley"},{"id":"sc_fortified_hull","name":"Fortified Frame","description":"Passive: -12% damage taken and +10% HP.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"dmgReducePct":0.12,"hpPct":0.1}},{"id":"sc_demolition_shells","name":"Heavy Shells","description":"Upgrades Siege Volley to 150% ATK and ignores 25% DEF.","kind":"active_upgrade","unlockLevel":25,"unlockStar":3,"target":"random_enemies","targetCount":3,"atkMult":1.5,"ignoreDefPct":0.25,"vfxId":"siege_volley"}],"primaryAttr":"int","dotaAttrs":{"str":22,"agi":10,"int":18,"strGain":2.1,"agiGain":0.9,"intGain":1.8}},{"id":"alpha_wolf","name":"Alpha Wolf","title":"Jungle Pack Leader","rarity":"R","role":"dps","range":"melee","powerSpike":"fodder","stats":{"hp":740,"atk":94,"def":22,"spd":116,"critChance":0.16,"critMult":1.65,"energyGain":1.05},"visual":{"silhouette":"wolf_beast","weapon":"claws","aura":"crimson","primary":"#94A3B8","secondary":"#334155","glow":"#F87171","portraitUrl":"./assets/portraits/alpha_wolf.webp","spriteUrl":"./assets/heroes/alpha_wolf.webp","modelUrl":"./assets/models/alpha_wolf.glb"},"skills":[{"id":"aw_feral_bite","name":"Feral Rend","description":"Savagely bites the enemy for 195% ATK with 15% lifesteal.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"single_enemy","atkMult":1.95,"vfxId":"feral_bite"},{"id":"aw_pack_aura","name":"Packleader Aura","description":"Aura: Grants all allies +12% ATK.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"atkPct":0.12}},{"id":"aw_critical_fangs","name":"Critical Fangs","description":"Passive: +12% Crit Chance and +25% Crit Damage.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"self","statMods":{"critChance":0.12,"critMult":0.25}}],"primaryAttr":"agi","dotaAttrs":{"str":16,"agi":24,"int":12,"strGain":1.6,"agiGain":2.5,"intGain":1}},{"id":"centaur_brute","name":"Centaur Brute","title":"Large Camp Enforcer","rarity":"R","role":"control","range":"melee","powerSpike":"fodder","stats":{"hp":990,"atk":76,"def":32,"spd":96,"critChance":0.08,"critMult":1.5,"energyGain":1},"visual":{"silhouette":"centaur_warrior","weapon":"halberd","aura":"nature","primary":"#059669","secondary":"#78350F","glow":"#34D399","portraitUrl":"./assets/portraits/centaur_brute.webp","spriteUrl":"./assets/heroes/centaur_brute.webp","modelUrl":"./assets/models/centaur_brute.glb"},"skills":[{"id":"cb_war_stomp","name":"War Stomp","description":"Slams enemy frontline for 135% ATK and stuns for 1.5s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"frontline","atkMult":1.35,"stunSec":1.5,"vfxId":"war_stomp"},{"id":"cb_cloak_aura","name":"Cloak Aura","description":"Aura: Grants all allies +10% DEF.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"defPct":0.1}},{"id":"cb_tremor_stomp","name":"Tremor Stomp","description":"Upgrades War Stomp to 165% ATK and 2.1s stun.","kind":"active_upgrade","unlockLevel":25,"unlockStar":3,"target":"frontline","atkMult":1.65,"stunSec":2.1,"vfxId":"war_stomp"}],"primaryAttr":"str","dotaAttrs":{"str":24,"agi":15,"int":12,"strGain":2.6,"agiGain":1.3,"intGain":1}},{"id":"ancient_golem","name":"Ancient Golem","title":"Granite Sentinel","rarity":"R","role":"tank","range":"melee","powerSpike":"fodder","stats":{"hp":1150,"atk":66,"def":42,"spd":84,"critChance":0.05,"critMult":1.5,"energyGain":0.98},"visual":{"silhouette":"stone_golem","weapon":"rock_fists","aura":"slate","primary":"#475569","secondary":"#10B981","glow":"#6EE7B7","portraitUrl":"./assets/portraits/ancient_golem.webp","spriteUrl":"./assets/heroes/ancient_golem.webp","modelUrl":"./assets/models/ancient_golem.glb"},"skills":[{"id":"ag_boulder_toss","name":"Hurl Boulder","description":"Hurls granite at the highest-ATK enemy for 165% ATK and 1.4s stun.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"highest_atk_enemy","atkMult":1.65,"stunSec":1.4,"vfxId":"boulder_toss"},{"id":"ag_granite_aura","name":"Granite Aura","description":"Aura: Grants all allies +12% Max HP.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"hpPct":0.12}},{"id":"ag_bedrock_shell","name":"Bedrock Shell","description":"Passive: +20% DEF and reflects 12% incoming damage.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"self","statMods":{"defPct":0.2,"reflectPct":0.12}}],"primaryAttr":"str","dotaAttrs":{"str":28,"agi":10,"int":12,"strGain":3.1,"agiGain":0.8,"intGain":1}},{"id":"ogre_magi","name":"Ogre Magi","title":"Two-Headed Pyromancer","rarity":"SR","role":"support","range":"melee","powerSpike":"early","stats":{"hp":1060,"atk":84,"def":32,"spd":98,"critChance":0.1,"critMult":1.55,"energyGain":1.08},"visual":{"silhouette":"two_headed_mage","weapon":"club_staff","aura":"flame","primary":"#6366F1","secondary":"#EA580C","glow":"#A5B4FC","portraitUrl":"./assets/portraits/ogre_magi.webp","spriteUrl":"./assets/heroes/ogre_magi.webp","modelUrl":"./assets/models/ogre_magi.glb"},"skills":[{"id":"om_fireblast","name":"Fireblast","description":"Blasts an enemy for 195% ATK and stuns for 1.5s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"single_enemy","atkMult":1.95,"stunSec":1.5,"vfxId":"fireblast"},{"id":"om_bloodlust","name":"Bloodlust","description":"On cast, surges all allies' SPD by +22% for 5s.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"all_allies","buff":{"stat":"spdPct","amount":0.22,"durationSec":5},"vfxId":"bloodlust"},{"id":"om_ignite","name":"Ignite","description":"On cast, scorches 2 enemies for 95% ATK and -18% SPD for 4s.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"random_enemies","targetCount":2,"atkMult":0.95,"debuff":{"stat":"spdPct","amount":-0.18,"durationSec":4},"vfxId":"ignite"},{"id":"om_multicast","name":"Multicast","description":"Passive: 35% chance on skill cast to multicast Fireblast a second time.","kind":"passive","unlockLevel":40,"unlockStar":4,"target":"self","trigger":"multicast","statMods":{"energyGainPct":0.12},"vfxId":"multicast"}],"primaryAttr":"str","dotaAttrs":{"str":23,"agi":15,"int":0,"strGain":4.2,"agiGain":1.5,"intGain":0}},{"id":"crystal_maiden","name":"Crystal Maiden","title":"Keeper of Icewrack","rarity":"SR","role":"support","range":"ranged","powerSpike":"early","stats":{"hp":770,"atk":96,"def":20,"spd":104,"critChance":0.1,"critMult":1.55,"energyGain":1.15},"visual":{"silhouette":"frost_sorceress","weapon":"frost_staff","aura":"frost","primary":"#38BDF8","secondary":"#4F46E5","glow":"#BAE6FD","portraitUrl":"./assets/portraits/crystal_maiden.webp","spriteUrl":"./assets/heroes/crystal_maiden.webp","modelUrl":"./assets/models/crystal_maiden.glb"},"skills":[{"id":"cm_crystal_nova","name":"Crystal Nova","description":"Chills all enemies for 125% ATK and reduces their SPD by 20% for 4s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.25,"debuff":{"stat":"spdPct","amount":-0.2,"durationSec":4},"vfxId":"crystal_nova"},{"id":"cm_arcane_aura","name":"Arcane Aura","description":"Aura: Boosts all allies' Energy Gain by +24%.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"energyGainPct":0.24}},{"id":"cm_frostbite","name":"Frostbite","description":"On cast, encases the highest-ATK enemy for 105% ATK and 1.8s stun.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"highest_atk_enemy","atkMult":1.05,"stunSec":1.8,"vfxId":"frostbite"},{"id":"cm_freezing_field","name":"Freezing Field","description":"Upgrades Crystal Nova to 160% ATK and grants +15% DEF.","kind":"active_upgrade","unlockLevel":40,"unlockStar":4,"target":"all_enemies","atkMult":1.6,"debuff":{"stat":"spdPct","amount":-0.25,"durationSec":4},"statMods":{"defPct":0.15},"vfxId":"freezing_field"}],"primaryAttr":"int","dotaAttrs":{"str":17,"agi":16,"int":18,"strGain":2.2,"agiGain":1.8,"intGain":3.3}},{"id":"axe","name":"Axe","title":"Red Mist Berserker","rarity":"SR","role":"tank","range":"melee","powerSpike":"early","stats":{"hp":1160,"atk":84,"def":38,"spd":102,"critChance":0.1,"critMult":1.6,"energyGain":1.06},"visual":{"silhouette":"berserker_brute","weapon":"great_axe","aura":"crimson","primary":"#DC2626","secondary":"#4338CA","glow":"#FCA5A5","portraitUrl":"./assets/portraits/axe.webp","spriteUrl":"./assets/heroes/axe.webp","modelUrl":"./assets/models/axe.glb"},"skills":[{"id":"axe_berserkers_call","name":"Berserker's Call","description":"Taunts enemy frontline for 2.6s, boosts own DEF +45% for 4s, and deals 120% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"frontline","atkMult":1.2,"tauntSec":2.6,"buff":{"stat":"defPct","amount":0.45,"durationSec":4},"vfxId":"berserkers_call"},{"id":"axe_counter_helix","name":"Counter Helix","description":"Passive: Every 4th hit taken spins in a 360° Counter Helix dealing 115% ATK Pure damage to enemy frontline.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"frontline","trigger":"counter_helix","statMods":{"hpPct":0.1},"vfxId":"counter_helix"},{"id":"axe_battle_hunger","name":"Battle Hunger","description":"Passive: +16% ATK and +12% Lifesteal.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"self","statMods":{"atkPct":0.16,"lifesteal":0.12}},{"id":"axe_culling_blade","name":"Culling Blade","description":"On cast, executes lowest HP enemy with Pure damage (260% under 35% HP). On kill: +60 Energy, +10 Battle DEF, +20% Ally SPD.","kind":"cast_rider","unlockLevel":40,"unlockStar":4,"target":"lowest_hp_enemy","atkMult":1.65,"ignoreDefPct":0.5,"trigger":"execute_bonus","vfxId":"culling_blade"}],"primaryAttr":"str","dotaAttrs":{"str":25,"agi":20,"int":18,"strGain":2.8,"agiGain":1.7,"intGain":1.6}},{"id":"centaur_warrunner","name":"Centaur Warrunner","title":"Arena Champion","rarity":"SR","role":"tank","range":"melee","powerSpike":"early","stats":{"hp":1240,"atk":80,"def":40,"spd":96,"critChance":0.08,"critMult":1.55,"energyGain":1.02},"visual":{"silhouette":"centaur_warrior","weapon":"great_axe","aura":"slate","primary":"#4F46E5","secondary":"#991B1B","glow":"#818CF8","portraitUrl":"./assets/portraits/centaur_warrunner.webp","spriteUrl":"./assets/heroes/centaur_warrunner.webp","modelUrl":"./assets/models/centaur_warrunner.glb"},"skills":[{"id":"cw_hoof_stomp","name":"Hoof Stomp","description":"Crushes enemy frontline for 155% ATK and stuns for 1.8s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"frontline","atkMult":1.55,"stunSec":1.8,"vfxId":"hoof_stomp"},{"id":"cw_retaliate","name":"Retaliate","description":"Passive: Reflects 20% of incoming damage and adds +15% Max HP.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"reflectPct":0.2,"hpPct":0.15}},{"id":"cw_double_edge","name":"Double Edge","description":"On cast, cleaves highest-ATK enemy for 145% ATK.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"highest_atk_enemy","atkMult":1.45,"vfxId":"culling_blade"},{"id":"cw_stampede","name":"Stampede","description":"On cast, grants all allies +25% SPD and -15% damage taken for 4s.","kind":"cast_rider","unlockLevel":40,"unlockStar":4,"target":"all_allies","buff":{"stat":"dmgReducePct","amount":0.15,"durationSec":4},"vfxId":"stampede"}],"primaryAttr":"str","dotaAttrs":{"str":27,"agi":15,"int":15,"strGain":4,"agiGain":1,"intGain":1.6}},{"id":"witch_doctor","name":"Witch Doctor","title":"Voodoo Restorationist","rarity":"SR","role":"healer","range":"ranged","powerSpike":"early","stats":{"hp":810,"atk":92,"def":22,"spd":104,"critChance":0.1,"critMult":1.55,"energyGain":1.12},"visual":{"silhouette":"voodoo_mystic","weapon":"voodoo_totem","aura":"arcane","primary":"#7C3AED","secondary":"#10B981","glow":"#C4B5FD","portraitUrl":"./assets/portraits/witch_doctor.webp","spriteUrl":"./assets/heroes/witch_doctor.webp","modelUrl":"./assets/models/witch_doctor.glb"},"skills":[{"id":"wd_paralyzing_cask","name":"Paralyzing Cask","description":"Bounces a cursed cask across 3 enemies for 115% ATK and 1.1s stun.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"random_enemies","targetCount":3,"atkMult":1.15,"stunSec":1.1,"vfxId":"paralyzing_cask"},{"id":"wd_voodoo_restoration","name":"Voodoo Restoration","description":"On cast, heals all allies for 110% ATK.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"all_allies","healAtkMult":1.1,"vfxId":"voodoo_restoration"},{"id":"wd_maledict","name":"Maledict","description":"Passive: +16% Heal Power and +14% ATK.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"self","statMods":{"healBonusPct":0.16,"atkPct":0.14}},{"id":"wd_death_ward","name":"Death Ward","description":"Upgrades Cask into a Death Ward barrage: 4 strikes at 120% ATK ignoring 35% DEF.","kind":"active_upgrade","unlockLevel":40,"unlockStar":4,"target":"random_enemies","targetCount":4,"atkMult":1.2,"ignoreDefPct":0.35,"stunSec":1.1,"vfxId":"death_ward"}],"primaryAttr":"int","dotaAttrs":{"str":18,"agi":13,"int":22,"strGain":2.3,"agiGain":1.4,"intGain":3.3}},{"id":"dazzle","name":"Dazzle","title":"Shadow Priest","rarity":"SR","role":"healer","range":"ranged","powerSpike":"early","stats":{"hp":830,"atk":90,"def":24,"spd":106,"critChance":0.08,"critMult":1.5,"energyGain":1.14},"visual":{"silhouette":"shadow_priest","weapon":"shadow_wand","aura":"shadow","primary":"#EC4899","secondary":"#6366F1","glow":"#F472B6","portraitUrl":"./assets/portraits/dazzle.webp","spriteUrl":"./assets/heroes/dazzle.webp","modelUrl":"./assets/models/dazzle.glb"},"skills":[{"id":"dz_shadow_wave","name":"Shadow Wave","description":"Heals all allies for 120% ATK and lashes enemy frontline for 110% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_allies","healAtkMult":1.2,"vfxId":"shadow_wave"},{"id":"dz_bad_juju","name":"Bad Juju","description":"Aura: Grants all allies +14% DEF and +10% Energy Gain.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"defPct":0.14,"energyGainPct":0.1}},{"id":"dz_poison_touch","name":"Poison Touch","description":"On cast, strikes 2 enemies for 95% ATK and reduces DEF by 20% for 4s.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"random_enemies","targetCount":2,"atkMult":0.95,"debuff":{"stat":"defPct","amount":-0.2,"durationSec":4},"vfxId":"shadow_wave"},{"id":"dz_shallow_grave","name":"Shallow Grave","description":"Passive: Once per battle, prevents a lethal blow on an ally and restores 22% HP.","kind":"passive","unlockLevel":40,"unlockStar":4,"target":"all_allies","trigger":"shallow_grave","statMods":{"healBonusPct":0.18},"vfxId":"shallow_grave"}],"primaryAttr":"uni","dotaAttrs":{"str":18,"agi":20,"int":25,"strGain":2.3,"agiGain":1.7,"intGain":2.8}},{"id":"lina","name":"Lina","title":"Slayer of Ozh","rarity":"SR","role":"dps","range":"ranged","powerSpike":"early","stats":{"hp":745,"atk":112,"def":18,"spd":112,"critChance":0.16,"critMult":1.65,"energyGain":1.08},"visual":{"silhouette":"flame_sorceress","weapon":"fire_plume","aura":"flame","primary":"#F97316","secondary":"#6366F1","glow":"#FDBA74","portraitUrl":"./assets/portraits/lina.webp","spriteUrl":"./assets/heroes/lina.webp","modelUrl":"./assets/models/lina.glb"},"skills":[{"id":"lina_laguna_blade","name":"Laguna Blade","description":"Searing lightning bolt hits highest-ATK enemy for 250% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"highest_atk_enemy","atkMult":2.5,"vfxId":"laguna_blade"},{"id":"lina_dragon_slave","name":"Dragon Slave","description":"On cast, sweeps enemy frontline for 115% ATK.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"frontline","atkMult":1.15,"vfxId":"dragon_slave"},{"id":"lina_fiery_soul","name":"Fiery Soul","description":"Passive: Each skill cast stacks +14% SPD and +10% ATK (max 3 stacks).","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"self","trigger":"fiery_soul","statMods":{"critChance":0.08}},{"id":"lina_pure_laguna","name":"Overcharged Laguna","description":"Upgrades Laguna Blade to 295% ATK and ignores 45% DEF.","kind":"active_upgrade","unlockLevel":40,"unlockStar":4,"target":"highest_atk_enemy","atkMult":2.95,"ignoreDefPct":0.45,"vfxId":"laguna_blade"}],"primaryAttr":"int","dotaAttrs":{"str":20,"agi":23,"int":30,"strGain":2.4,"agiGain":2.4,"intGain":3.8}},{"id":"jakiro","name":"Jakiro","title":"Twin Head Dragon","rarity":"SR","role":"aoe","range":"ranged","powerSpike":"early","stats":{"hp":890,"atk":98,"def":26,"spd":98,"critChance":0.1,"critMult":1.55,"energyGain":1.06},"visual":{"silhouette":"twin_dragon","weapon":"twin_breath","aura":"frost","primary":"#0EA5E9","secondary":"#EA580C","glow":"#7DD3FC","portraitUrl":"./assets/portraits/jakiro.webp","spriteUrl":"./assets/heroes/jakiro.webp","modelUrl":"./assets/models/jakiro.glb"},"skills":[{"id":"jk_dual_breath","name":"Dual Breath","description":"Bathes all enemies in fire and frost for 130% ATK and -18% SPD for 4s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.3,"debuff":{"stat":"spdPct","amount":-0.18,"durationSec":4},"vfxId":"dual_breath"},{"id":"jk_ice_path","name":"Ice Path","description":"On cast, freezes enemy frontline for 1.5s.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"frontline","atkMult":0.55,"stunSec":1.5,"vfxId":"ice_path"},{"id":"jk_liquid_fire","name":"Liquid Fire","description":"Passive: +16% ATK and lowers all enemies' SPD by 8%.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"self","statMods":{"atkPct":0.16},"auraMods":{"enemySpdPct":-0.08}},{"id":"jk_macropyre","name":"Macropyre","description":"Upgrades Dual Breath into Macropyre: 165% ATK to all enemies, ignoring 25% DEF.","kind":"active_upgrade","unlockLevel":40,"unlockStar":4,"target":"all_enemies","atkMult":1.65,"ignoreDefPct":0.25,"debuff":{"stat":"spdPct","amount":-0.22,"durationSec":4},"vfxId":"macropyre"}],"primaryAttr":"int","dotaAttrs":{"str":25,"agi":15,"int":26,"strGain":3,"agiGain":1.2,"intGain":3.2}},{"id":"abaddon","name":"Abaddon","title":"Lord of Avernus","rarity":"SR","role":"tank","range":"melee","powerSpike":"early","stats":{"hp":1150,"atk":82,"def":37,"spd":102,"critChance":0.08,"critMult":1.55,"energyGain":1.05},"visual":{"silhouette":"death_knight","weapon":"runeblade","aura":"void","primary":"#0D9488","secondary":"#4338CA","glow":"#5EEAD4","portraitUrl":"./assets/portraits/abaddon.webp","spriteUrl":"./assets/heroes/abaddon.webp","modelUrl":"./assets/models/abaddon.glb"},"skills":[{"id":"ab_aphotic_shield","name":"Aphotic Shield","description":"Shields lowest HP ally for 24% of Abaddon's Max HP and strikes front enemy for 145% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"lowest_hp_ally","shieldMaxHpPct":0.24,"vfxId":"aphotic_shield"},{"id":"ab_mist_coil","name":"Mist Coil","description":"On cast, heals lowest HP ally for 130% ATK.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"lowest_hp_ally","healAtkMult":1.3,"vfxId":"mist_coil"},{"id":"ab_curse_of_avernus","name":"Curse of Avernus","description":"Aura: Grants all allies +12% SPD and +10% ATK.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"all_allies","auraMods":{"spdPct":0.12,"atkPct":0.1}},{"id":"ab_borrowed_time","name":"Borrowed Time","description":"Passive: Once per battle below 35% HP, restores 32% Max HP and gains +30% Damage Reduction for 4s.","kind":"passive","unlockLevel":40,"unlockStar":4,"target":"self","trigger":"borrowed_time","statMods":{"hpPct":0.14},"vfxId":"borrowed_time"}],"primaryAttr":"uni","dotaAttrs":{"str":22,"agi":23,"int":18,"strGain":2.6,"agiGain":1.8,"intGain":1.6}},{"id":"mars","name":"Mars","title":"First Son of Heaven","rarity":"SR","role":"control","range":"melee","powerSpike":"early","stats":{"hp":1140,"atk":88,"def":38,"spd":100,"critChance":0.1,"critMult":1.6,"energyGain":1.04},"visual":{"silhouette":"spartan_warlord","weapon":"spear_shield","aura":"crimson","primary":"#B91C1C","secondary":"#6366F1","glow":"#FBBF24","portraitUrl":"./assets/portraits/mars.webp","spriteUrl":"./assets/heroes/mars.webp","modelUrl":"./assets/models/mars.glb"},"skills":[{"id":"mars_spear","name":"Spear of Mars","description":"Impales highest-ATK enemy for 180% ATK and stuns for 1.8s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"highest_atk_enemy","atkMult":1.8,"stunSec":1.8,"vfxId":"spear_of_mars"},{"id":"mars_bulwark","name":"Bulwark","description":"Passive: -18% incoming damage and +14% DEF.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"dmgReducePct":0.18,"defPct":0.14}},{"id":"mars_gods_rebuke","name":"God's Rebuke","description":"On cast, slams enemy frontline for 135% ATK.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"frontline","atkMult":1.35,"vfxId":"gods_rebuke"},{"id":"mars_arena_of_blood","name":"Arena of Blood","description":"On cast, summons an Arena of Blood taunting enemy frontline for 2s and granting all allies +15% ATK.","kind":"cast_rider","unlockLevel":40,"unlockStar":4,"target":"all_allies","buff":{"stat":"atkPct","amount":0.15,"durationSec":4},"vfxId":"arena_of_blood"}],"primaryAttr":"str","dotaAttrs":{"str":23,"agi":20,"int":21,"strGain":3.7,"agiGain":1.7,"intGain":2.2}},{"id":"juggernaut","name":"Juggernaut","title":"Masked Isle Duelist","rarity":"SSR","role":"dps","range":"melee","powerSpike":"mid","stats":{"hp":960,"atk":116,"def":28,"spd":120,"critChance":0.18,"critMult":1.7,"energyGain":1.08},"visual":{"silhouette":"samurai_blademaster","weapon":"katana","aura":"flame","primary":"#F59E0B","secondary":"#991B1B","glow":"#FDE68A","portraitUrl":"./assets/portraits/juggernaut.webp","spriteUrl":"./assets/heroes/juggernaut.webp","modelUrl":"./assets/models/juggernaut.glb"},"skills":[{"id":"jug_omnislash","name":"Omnislash","description":"Becomes invulnerable and blinks sequentially across 4 enemies dealing 85% ATK per slash.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"random_enemies","targetCount":4,"atkMult":0.85,"vfxId":"omnislash"},{"id":"jug_blade_dance","name":"Blade Dance","description":"Passive: +16% Crit Chance and +25% Crit Damage.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"critChance":0.16,"critMult":0.25}},{"id":"jug_healing_ward","name":"Healing Ward","description":"On cast, heals all allies for 10% of their Max HP.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"all_allies","healMaxHpPct":0.1,"vfxId":"healing_ward"},{"id":"jug_blade_fury","name":"Blade Fury","description":"Passive: +15% SPD, +12% Lifesteal, and every 3rd basic attack unleashes a golden Blade Fury spin.","kind":"passive","unlockLevel":45,"unlockStar":4,"target":"self","statMods":{"spdPct":0.15,"lifesteal":0.12},"vfxId":"blade_fury"},{"id":"jug_swiftslash","name":"Swiftslash Mastery","description":"Upgrades Omnislash to 5 slashes at 98% ATK ignoring 30% DEF.","kind":"active_upgrade","unlockLevel":65,"unlockStar":5,"target":"random_enemies","targetCount":5,"atkMult":0.98,"ignoreDefPct":0.3,"vfxId":"omnislash"}],"primaryAttr":"agi","dotaAttrs":{"str":20,"agi":34,"int":14,"strGain":2.2,"agiGain":2.8,"intGain":1.4}},{"id":"omniknight","name":"Omniknight","title":"Purist of the Omniscience","rarity":"SSR","role":"healer","range":"melee","powerSpike":"mid","stats":{"hp":1180,"atk":92,"def":38,"spd":100,"critChance":0.08,"critMult":1.5,"energyGain":1.12},"visual":{"silhouette":"holy_paladin","weapon":"warhammer","aura":"holy","primary":"#FBBF24","secondary":"#1E3A8A","glow":"#FEF3C7","portraitUrl":"./assets/portraits/omniknight.webp","spriteUrl":"./assets/heroes/omniknight.webp","modelUrl":"./assets/models/omniknight.glb"},"skills":[{"id":"omni_purification","name":"Purification","description":"Heals lowest HP ally for 220% ATK and blasts enemy frontline for 115% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"lowest_hp_ally","healAtkMult":2.2,"vfxId":"purification"},{"id":"omni_repel","name":"Heavenly Grace","description":"On cast, grants all allies +20% DEF and +15% ATK for 4s.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"all_allies","buff":{"stat":"defPct","amount":0.2,"durationSec":4},"vfxId":"guardian_angel"},{"id":"omni_degen_aura","name":"Degen Aura","description":"Aura: Reduces all enemies' SPD by 12% and grants allies +10% Max HP.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"all_allies","auraMods":{"enemySpdPct":-0.12,"hpPct":0.1}},{"id":"omni_guardian_angel","name":"Guardian Angel","description":"On cast, shields all allies for 18% of Omniknight's Max HP.","kind":"cast_rider","unlockLevel":45,"unlockStar":4,"target":"all_allies","shieldMaxHpPct":0.18,"vfxId":"guardian_angel"}],"primaryAttr":"str","dotaAttrs":{"str":23,"agi":15,"int":16,"strGain":3.1,"agiGain":2,"intGain":2.1}},{"id":"necrophos","name":"Necrophos","title":"Plague Pope","rarity":"SSR","role":"aoe","range":"ranged","powerSpike":"mid","stats":{"hp":960,"atk":104,"def":28,"spd":102,"critChance":0.1,"critMult":1.55,"energyGain":1.12},"visual":{"silhouette":"plague_reaper","weapon":"scythe","aura":"emerald","primary":"#10B981","secondary":"#D97706","glow":"#6EE7B7","portraitUrl":"./assets/portraits/necrophos.webp","spriteUrl":"./assets/heroes/necrophos.webp","modelUrl":"./assets/models/necrophos.glb"},"skills":[{"id":"necro_death_pulse","name":"Death Pulse","description":"Emits necrotic skulls: deals 120% ATK to all enemies and heals all allies for 85% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.2,"vfxId":"death_pulse"},{"id":"necro_pulse_heal","name":"Soul Mending","description":"On cast, Death Pulse restores 95% ATK HP to every ally.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"all_allies","healAtkMult":0.95,"vfxId":"death_pulse"},{"id":"necro_heartstopper","name":"Heartstopper Aura","description":"Passive: Drains 1.8% Max HP per second from all enemies.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"all_enemies","trigger":"heartstopper","statMods":{"hpPct":0.1}},{"id":"necro_ghost_shroud","name":"Ghost Shroud","description":"Passive: +20% Heal Power and +14% Damage Reduction.","kind":"passive","unlockLevel":45,"unlockStar":4,"target":"self","statMods":{"healBonusPct":0.2,"dmgReducePct":0.14}},{"id":"necro_reapers_scythe","name":"Reaper's Scythe","description":"On cast, executes lowest HP enemy for 180% ATK (260% under 40% HP) and stuns 1.4s.","kind":"cast_rider","unlockLevel":65,"unlockStar":5,"target":"lowest_hp_enemy","atkMult":1.8,"stunSec":1.4,"trigger":"execute_bonus","vfxId":"reapers_scythe"}],"primaryAttr":"int","dotaAttrs":{"str":18,"agi":12,"int":21,"strGain":2.5,"agiGain":1.3,"intGain":2.7}},{"id":"magnus","name":"Magnus","title":"Magnoceros Warbringer","rarity":"SSR","role":"control","range":"melee","powerSpike":"mid","stats":{"hp":1190,"atk":94,"def":38,"spd":100,"critChance":0.1,"critMult":1.6,"energyGain":1.06},"visual":{"silhouette":"horn_titan","weapon":"shockwave_halberd","aura":"storm","primary":"#D97706","secondary":"#1E293B","glow":"#FCD34D","portraitUrl":"./assets/portraits/magnus.webp","spriteUrl":"./assets/heroes/magnus.webp","modelUrl":"./assets/models/magnus.glb"},"skills":[{"id":"mag_reverse_polarity","name":"Reverse Polarity","description":"Pulls and crushes all enemies for 140% ATK and stuns for 1.8s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.4,"stunSec":1.8,"vfxId":"reverse_polarity"},{"id":"mag_empower","name":"Empower","description":"Aura: Grants all allies +18% ATK.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"atkPct":0.18}},{"id":"mag_shockwave","name":"Shockwave","description":"On cast, blasts enemy frontline for 130% ATK.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"frontline","atkMult":1.3,"vfxId":"shockwave"},{"id":"mag_skewer","name":"Horned Skewer","description":"Upgrades Reverse Polarity to 170% ATK and 2.2s stun; +15% Max HP.","kind":"active_upgrade","unlockLevel":45,"unlockStar":4,"target":"all_enemies","atkMult":1.7,"stunSec":2.2,"statMods":{"hpPct":0.15},"vfxId":"reverse_polarity"}],"primaryAttr":"uni","dotaAttrs":{"str":25,"agi":15,"int":19,"strGain":3.1,"agiGain":1.8,"intGain":2.1}},{"id":"tidehunter","name":"Tidehunter","title":"Abyssal Leviathan","rarity":"SSR","role":"tank","range":"melee","powerSpike":"mid","stats":{"hp":1340,"atk":84,"def":44,"spd":94,"critChance":0.08,"critMult":1.5,"energyGain":1.04},"visual":{"silhouette":"leviathan_warden","weapon":"anchor_blade","aura":"emerald","primary":"#0F766E","secondary":"#D97706","glow":"#5EEAD4","portraitUrl":"./assets/portraits/tidehunter.webp","spriteUrl":"./assets/heroes/tidehunter.webp","modelUrl":"./assets/models/tidehunter.glb"},"skills":[{"id":"th_ravage","name":"Ravage","description":"Erupts abyssal tentacles hitting all enemies for 135% ATK and stunning for 2.0s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.35,"stunSec":2,"vfxId":"ravage"},{"id":"th_kraken_shell","name":"Kraken Shell","description":"Passive: +20% Damage Reduction and +16% Max HP.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"self","statMods":{"dmgReducePct":0.2,"hpPct":0.16}},{"id":"th_anchor_smash","name":"Anchor Smash","description":"On cast, smashes enemy frontline for 125% ATK and reduces their ATK by 25% for 4s.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"frontline","atkMult":1.25,"debuff":{"stat":"atkPct","amount":-0.25,"durationSec":4},"vfxId":"anchor_smash"},{"id":"th_gush","name":"Abyssal Gush","description":"On cast, reduces enemy frontline DEF by 30% for 5s.","kind":"cast_rider","unlockLevel":45,"unlockStar":4,"target":"frontline","atkMult":0.65,"debuff":{"stat":"defPct","amount":-0.3,"durationSec":5},"vfxId":"ravage"}],"primaryAttr":"str","dotaAttrs":{"str":27,"agi":15,"int":18,"strGain":3.5,"agiGain":1.5,"intGain":1.7}},{"id":"luna","name":"Luna","title":"Moon Rider","rarity":"SSR","role":"aoe","range":"ranged","powerSpike":"mid","stats":{"hp":860,"atk":112,"def":24,"spd":118,"critChance":0.14,"critMult":1.65,"energyGain":1.08},"visual":{"silhouette":"moon_rider","weapon":"moon_glaive","aura":"storm","primary":"#F59E0B","secondary":"#1D4ED8","glow":"#93C5FD","portraitUrl":"./assets/portraits/luna.webp","spriteUrl":"./assets/heroes/luna.webp","modelUrl":"./assets/models/luna.glb"},"skills":[{"id":"luna_eclipse","name":"Eclipse","description":"Calls 4 Lucent Beams on random enemies for 110% ATK each.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"random_enemies","targetCount":4,"atkMult":1.1,"vfxId":"eclipse"},{"id":"luna_lunar_blessing","name":"Lunar Blessing","description":"Aura: Grants all allies +18% ATK.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"all_allies","auraMods":{"atkPct":0.18}},{"id":"luna_moon_glaives","name":"Moon Glaives","description":"Passive: Basic attacks bounce to 1 extra enemy for 55% damage.","kind":"passive","unlockLevel":25,"unlockStar":3,"target":"random_enemies","trigger":"moon_glaives","statMods":{"spdPct":0.1},"vfxId":"moon_glaives"},{"id":"luna_lucent_stun","name":"Lucent Beam","description":"On cast, strikes highest-ATK enemy for 125% ATK and 1.2s stun.","kind":"cast_rider","unlockLevel":45,"unlockStar":4,"target":"highest_atk_enemy","atkMult":1.25,"stunSec":1.2,"vfxId":"lucent_beam"},{"id":"luna_total_eclipse","name":"Total Eclipse","description":"Upgrades Eclipse to 5 beams at 130% ATK ignoring 25% DEF.","kind":"active_upgrade","unlockLevel":65,"unlockStar":5,"target":"random_enemies","targetCount":5,"atkMult":1.3,"ignoreDefPct":0.25,"vfxId":"eclipse"}],"primaryAttr":"agi","dotaAttrs":{"str":21,"agi":24,"int":23,"strGain":2.2,"agiGain":3.4,"intGain":1.9}},{"id":"sniper","name":"Sniper","title":"Keen Sharpshooter","rarity":"SSR","role":"dps","range":"ranged","powerSpike":"mid","stats":{"hp":770,"atk":120,"def":18,"spd":116,"critChance":0.2,"critMult":1.75,"energyGain":1.05},"visual":{"silhouette":"marksman_dwarf","weapon":"long_rifle","aura":"flame","primary":"#F59E0B","secondary":"#475569","glow":"#FDE047","portraitUrl":"./assets/portraits/sniper.webp","spriteUrl":"./assets/heroes/sniper.webp","modelUrl":"./assets/models/sniper.glb"},"skills":[{"id":"snp_assassinate","name":"Assassinate","description":"Locks onto the lowest HP enemy for 275% ATK ignoring 40% DEF.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"lowest_hp_enemy","atkMult":2.75,"ignoreDefPct":0.4,"vfxId":"assassinate"},{"id":"snp_headshot","name":"Headshot","description":"Passive: 28% chance on basic attack for +55% bonus damage and 0.6s mini-stun.","kind":"passive","unlockLevel":10,"unlockStar":2,"target":"single_enemy","trigger":"headshot","statMods":{"critChance":0.12}},{"id":"snp_shrapnel","name":"Shrapnel Barrage","description":"On cast, showers all enemies for 90% ATK and slows SPD by 18% for 4s.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"all_enemies","atkMult":0.9,"debuff":{"stat":"spdPct","amount":-0.18,"durationSec":4},"vfxId":"shrapnel"},{"id":"snp_take_aim","name":"Take Aim","description":"Passive: +22% ATK and +25% Crit Damage.","kind":"passive","unlockLevel":45,"unlockStar":4,"target":"self","statMods":{"atkPct":0.22,"critMult":0.25}}],"primaryAttr":"agi","dotaAttrs":{"str":19,"agi":27,"int":15,"strGain":2,"agiGain":3.2,"intGain":2.6}},{"id":"enigma","name":"Enigma","title":"Gravity Fundamental","rarity":"SSR","role":"control","range":"ranged","powerSpike":"mid","stats":{"hp":910,"atk":102,"def":26,"spd":104,"critChance":0.1,"critMult":1.55,"energyGain":1.14},"visual":{"silhouette":"void_entity","weapon":"gravity_orb","aura":"void","primary":"#8B5CF6","secondary":"#F59E0B","glow":"#DDD6FE","portraitUrl":"./assets/portraits/enigma.webp","spriteUrl":"./assets/heroes/enigma.webp","modelUrl":"./assets/models/enigma.glb"},"skills":[{"id":"en_black_hole","name":"Black Hole","description":"Crushes all enemies in a gravity well for 145% ATK ignoring 35% DEF and stunning for 2.2s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.45,"ignoreDefPct":0.35,"stunSec":2.2,"vfxId":"black_hole"},{"id":"en_midnight_pulse","name":"Midnight Pulse","description":"On cast, drains 18 energy from all enemies and deals 75% ATK.","kind":"cast_rider","unlockLevel":10,"unlockStar":2,"target":"all_enemies","atkMult":0.75,"energyDrain":18,"vfxId":"midnight_pulse"},{"id":"en_malefice","name":"Malefice","description":"On cast, locks highest-ATK enemy for 120% ATK and 1.4s stun.","kind":"cast_rider","unlockLevel":25,"unlockStar":3,"target":"highest_atk_enemy","atkMult":1.2,"stunSec":1.4,"vfxId":"black_hole"},{"id":"en_eidolon_surge","name":"Demonic Conversion","description":"Passive: +18% Energy Gain and +16% Max HP.","kind":"passive","unlockLevel":45,"unlockStar":4,"target":"self","statMods":{"energyGainPct":0.18,"hpPct":0.16}},{"id":"en_cosmic_singularity","name":"Cosmic Singularity","description":"Upgrades Black Hole to 180% ATK ignoring 50% DEF and 2.5s stun.","kind":"active_upgrade","unlockLevel":65,"unlockStar":5,"target":"all_enemies","atkMult":1.8,"ignoreDefPct":0.5,"stunSec":2.5,"vfxId":"black_hole"}],"primaryAttr":"uni","dotaAttrs":{"str":21,"agi":14,"int":19,"strGain":2.5,"agiGain":1,"intGain":3.6}},{"id":"faceless_void","name":"Faceless Void","title":"Claszureme Harvester","rarity":"UR","role":"dps","range":"melee","powerSpike":"late","stats":{"hp":1080,"atk":124,"def":32,"spd":124,"critChance":0.18,"critMult":1.75,"energyGain":1.08},"visual":{"silhouette":"chronos_stalker","weapon":"time_mace","aura":"void","primary":"#F43F5E","secondary":"#6D28D9","glow":"#FDA4AF","portraitUrl":"./assets/portraits/faceless_void.webp","spriteUrl":"./assets/heroes/faceless_void.webp","modelUrl":"./assets/models/faceless_void.glb"},"skills":[{"id":"fv_chronosphere","name":"Chronosphere","description":"Freezes all enemies inside a 2.5s Chronosphere dome (unable to act or charge attacks), strikes foes for 140% ATK, and grants Void +45% SPD.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.4,"stunSec":2.5,"vfxId":"chronosphere"},{"id":"fv_time_lock","name":"Time Lock","description":"Passive: 24% chance on basic attack for a bonus strike + 0.8s stun.","kind":"passive","unlockLevel":15,"unlockStar":2,"target":"single_enemy","trigger":"time_lock","statMods":{"spdPct":0.1},"vfxId":"time_lock"},{"id":"fv_time_walk","name":"Time Walk","description":"Passive: +20% Evasion and heals 12% Max HP on every skill cast.","kind":"passive","unlockLevel":30,"unlockStar":3,"target":"self","statMods":{"evasion":0.2},"vfxId":"time_walk"},{"id":"fv_time_dilation","name":"Time Dilation","description":"On cast, slows all enemies' SPD by 25% for 4s and heals self 14% Max HP.","kind":"cast_rider","unlockLevel":50,"unlockStar":4,"target":"all_enemies","debuff":{"stat":"spdPct","amount":-0.25,"durationSec":4},"vfxId":"chronosphere"},{"id":"fv_claszureme_frenzy","name":"Chrono Mastery","description":"Upgrades Chronosphere to 180% ATK, 2.8s time-freeze, Void +45% SPD, and +18% Crit Chance.","kind":"active_upgrade","unlockLevel":70,"unlockStar":5,"target":"all_enemies","atkMult":1.8,"stunSec":2.8,"statMods":{"critChance":0.18},"vfxId":"chronosphere"}],"primaryAttr":"agi","dotaAttrs":{"str":20,"agi":19,"int":15,"strGain":2.4,"agiGain":3,"intGain":1.5}},{"id":"drow_ranger","name":"Drow Ranger","title":"Traxex of the Mark","rarity":"UR","role":"dps","range":"ranged","powerSpike":"late","stats":{"hp":840,"atk":130,"def":20,"spd":126,"critChance":0.22,"critMult":1.8,"energyGain":1.08},"visual":{"silhouette":"frost_archer","weapon":"ice_bow","aura":"frost","primary":"#E11D48","secondary":"#1E40AF","glow":"#93C5FD","portraitUrl":"./assets/portraits/drow_ranger.webp","spriteUrl":"./assets/heroes/drow_ranger.webp","modelUrl":"./assets/models/drow_ranger.glb"},"skills":[{"id":"dr_multishot","name":"Multishot","description":"Unleashes frost arrows across 4 enemies for 145% ATK and -20% SPD for 3s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"random_enemies","targetCount":4,"atkMult":1.45,"debuff":{"stat":"spdPct","amount":-0.2,"durationSec":3},"vfxId":"multishot"},{"id":"dr_precision_aura","name":"Precision Aura","description":"Aura: Grants all ranged allies +24% ATK and +14% SPD.","kind":"passive","unlockLevel":15,"unlockStar":2,"target":"all_allies","auraMods":{"atkPct":0.24,"spdPct":0.14,"rangedOnly":true}},{"id":"dr_gust","name":"Gust","description":"On cast, blasts enemy frontline for 120% ATK and stuns for 1.3s.","kind":"cast_rider","unlockLevel":30,"unlockStar":3,"target":"frontline","atkMult":1.2,"stunSec":1.3,"vfxId":"gust"},{"id":"dr_marksmanship","name":"Marksmanship","description":"Passive: Basic attacks have 35% chance to pierce 100% DEF.","kind":"passive","unlockLevel":50,"unlockStar":4,"target":"self","trigger":"marksmanship","statMods":{"critChance":0.12}},{"id":"dr_glacier_volley","name":"Glacier Volley","description":"Upgrades Multishot to 5 arrows at 175% ATK ignoring 35% DEF.","kind":"active_upgrade","unlockLevel":70,"unlockStar":5,"target":"random_enemies","targetCount":5,"atkMult":1.75,"ignoreDefPct":0.35,"vfxId":"multishot"}],"primaryAttr":"agi","dotaAttrs":{"str":16,"agi":20,"int":15,"strGain":1.9,"agiGain":2.9,"intGain":1.4}},{"id":"phantom_assassin","name":"Phantom Assassin","title":"Veiled Sisters Blade","rarity":"UR","role":"dps","range":"melee","powerSpike":"late","stats":{"hp":940,"atk":134,"def":24,"spd":128,"critChance":0.25,"critMult":2,"energyGain":1.06},"visual":{"silhouette":"phantom_assassin","weapon":"twin_daggers","aura":"shadow","primary":"#F43F5E","secondary":"#0F766E","glow":"#FDA4AF","portraitUrl":"./assets/portraits/phantom_assassin.webp","spriteUrl":"./assets/heroes/phantom_assassin.webp","modelUrl":"./assets/models/phantom_assassin.glb"},"skills":[{"id":"pa_phantom_strike","name":"Phantom Strike","description":"Blinks behind the lowest HP enemy for 260% ATK and +35% SPD for 4s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"lowest_hp_enemy","atkMult":2.6,"buff":{"stat":"spdPct","amount":0.35,"durationSec":4},"vfxId":"phantom_strike"},{"id":"pa_blur","name":"Blur","description":"Passive: +28% Evasion against incoming attacks.","kind":"passive","unlockLevel":15,"unlockStar":2,"target":"self","statMods":{"evasion":0.28}},{"id":"pa_coup_de_grace","name":"Coup de Grace","description":"Passive: +16% Crit Chance and +85% Crit Damage.","kind":"passive","unlockLevel":30,"unlockStar":3,"target":"self","statMods":{"critChance":0.16,"critMult":0.85},"vfxId":"coup_de_grace"},{"id":"pa_stifling_dagger","name":"Stifling Dagger","description":"On cast, throws a dagger at highest-ATK enemy for 165% ATK and -25% SPD.","kind":"cast_rider","unlockLevel":50,"unlockStar":4,"target":"highest_atk_enemy","atkMult":1.65,"debuff":{"stat":"spdPct","amount":-0.25,"durationSec":4},"vfxId":"stifling_dagger"},{"id":"pa_methodical_kill","name":"Veiled Execution","description":"Upgrades Phantom Strike to 315% ATK ignoring 45% DEF with +18% Lifesteal.","kind":"active_upgrade","unlockLevel":70,"unlockStar":5,"target":"lowest_hp_enemy","atkMult":3.15,"ignoreDefPct":0.45,"statMods":{"lifesteal":0.18},"vfxId":"phantom_strike"}],"primaryAttr":"agi","dotaAttrs":{"str":19,"agi":23,"int":15,"strGain":2.2,"agiGain":3.4,"intGain":1.4}},{"id":"tinker","name":"Tinker","title":"Keen Architect","rarity":"UR","role":"aoe","range":"ranged","powerSpike":"late","stats":{"hp":870,"atk":122,"def":24,"spd":110,"critChance":0.12,"critMult":1.65,"energyGain":1.18},"visual":{"silhouette":"clockwork_artificer","weapon":"laser_pack","aura":"tech","primary":"#FB7185","secondary":"#CA8A04","glow":"#FDE047","portraitUrl":"./assets/portraits/tinker.webp","spriteUrl":"./assets/heroes/tinker.webp","modelUrl":"./assets/models/tinker.glb"},"skills":[{"id":"tk_heat_seeking_missile","name":"Heat-Seeking Missiles","description":"Launches homing rockets at 3 enemies for 155% ATK ignoring 30% DEF.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"random_enemies","targetCount":3,"atkMult":1.55,"ignoreDefPct":0.3,"vfxId":"heat_seeking_missile"},{"id":"tk_laser","name":"Laser Beam","description":"On cast, blasts highest-ATK enemy for 165% ATK and reduces ATK by 25% for 4s.","kind":"cast_rider","unlockLevel":15,"unlockStar":2,"target":"highest_atk_enemy","atkMult":1.65,"debuff":{"stat":"atkPct","amount":-0.25,"durationSec":4},"vfxId":"laser_beam"},{"id":"tk_defense_matrix","name":"Defense Matrix","description":"On cast, shields lowest HP ally for 22% of Tinker's Max HP.","kind":"cast_rider","unlockLevel":30,"unlockStar":3,"target":"lowest_hp_ally","shieldMaxHpPct":0.22,"vfxId":"defense_matrix"},{"id":"tk_march","name":"March of the Machines","description":"On cast, clockwork bots swarm all enemies for 95% ATK.","kind":"cast_rider","unlockLevel":50,"unlockStar":4,"target":"all_enemies","atkMult":0.95,"vfxId":"march_machines"},{"id":"tk_rearm","name":"Rearm","description":"Passive: Refunds 38 Energy after every cast and adds +16% ATK.","kind":"passive","unlockLevel":70,"unlockStar":5,"target":"self","energyRefund":38,"statMods":{"atkPct":0.16}}],"primaryAttr":"int","dotaAttrs":{"str":19,"agi":17,"int":30,"strGain":2.3,"agiGain":1.4,"intGain":3.3}},{"id":"invoker","name":"Invoker","title":"Arsenal Magus","rarity":"UR","role":"aoe","range":"ranged","powerSpike":"late","stats":{"hp":910,"atk":124,"def":25,"spd":114,"critChance":0.14,"critMult":1.7,"energyGain":1.16},"visual":{"silhouette":"arcane_invoker","weapon":"tri_orbs","aura":"arcane","primary":"#F43F5E","secondary":"#7C3AED","glow":"#FBBF24","portraitUrl":"./assets/portraits/invoker.webp","spriteUrl":"./assets/heroes/invoker.webp","modelUrl":"./assets/models/invoker.glb"},"skills":[{"id":"inv_chaos_meteor","name":"Chaos Meteor","description":"Drops a blazing meteor across all enemies for 150% ATK.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"all_enemies","atkMult":1.5,"vfxId":"chaos_meteor"},{"id":"inv_tornado","name":"Tornado","description":"On cast, lifts enemy frontline for 105% ATK and 1.6s stun.","kind":"cast_rider","unlockLevel":15,"unlockStar":2,"target":"frontline","atkMult":1.05,"stunSec":1.6,"vfxId":"tornado"},{"id":"inv_emp","name":"EMP Pulse","description":"On cast, drains 22 Energy from all enemies and restores 14 Energy to self.","kind":"cast_rider","unlockLevel":30,"unlockStar":3,"target":"all_enemies","atkMult":0.65,"energyDrain":22,"vfxId":"emp"},{"id":"inv_alacrity","name":"Alacrity","description":"On cast, surges all allies' ATK +16% and SPD +16% for 4s.","kind":"cast_rider","unlockLevel":50,"unlockStar":4,"target":"all_allies","buff":{"stat":"atkPct","amount":0.16,"durationSec":4},"vfxId":"alacrity"},{"id":"inv_cataclysm","name":"Sun Strike Cataclysm","description":"Upgrades Chaos Meteor to 190% ATK ignoring 35% DEF and boosts Energy Gain +18%.","kind":"active_upgrade","unlockLevel":70,"unlockStar":5,"target":"all_enemies","atkMult":1.9,"ignoreDefPct":0.35,"statMods":{"energyGainPct":0.18},"vfxId":"sun_strike"}],"primaryAttr":"int","dotaAttrs":{"str":19,"agi":14,"int":19,"strGain":2.6,"agiGain":1.8,"intGain":4}},{"id":"wraith_king","name":"Wraith King","title":"Ostarion the Undying","rarity":"UR","role":"tank","range":"melee","powerSpike":"late","stats":{"hp":1390,"atk":100,"def":42,"spd":100,"critChance":0.14,"critMult":1.75,"energyGain":1.06},"visual":{"silhouette":"skeleton_king","weapon":"greatsword","aura":"emerald","primary":"#E11D48","secondary":"#059669","glow":"#34D399","portraitUrl":"./assets/portraits/wraith_king.webp","spriteUrl":"./assets/heroes/wraith_king.webp","modelUrl":"./assets/models/wraith_king.glb"},"skills":[{"id":"wk_wraithfire_blast","name":"Wraithfire Blast","description":"Hurls spectral fire at highest-ATK enemy for 200% ATK and stuns for 1.8s.","kind":"active","unlockLevel":1,"unlockStar":1,"target":"highest_atk_enemy","atkMult":2,"stunSec":1.8,"vfxId":"wraithfire_blast"},{"id":"wk_vampiric_spirit","name":"Vampiric Spirit","description":"Aura: Grants all allies +18% Lifesteal.","kind":"passive","unlockLevel":15,"unlockStar":2,"target":"all_allies","auraMods":{"lifesteal":0.18}},{"id":"wk_mortal_strike","name":"Mortal Strike","description":"Passive: Every 3rd basic attack is a guaranteed critical hit (+40% Crit Damage).","kind":"passive","unlockLevel":30,"unlockStar":3,"target":"self","trigger":"mortal_strike","statMods":{"critMult":0.4}},{"id":"wk_bone_guard","name":"Bone Guard","description":"Passive: +20% Max HP and +20% DEF.","kind":"passive","unlockLevel":50,"unlockStar":4,"target":"self","statMods":{"hpPct":0.2,"defPct":0.2}},{"id":"wk_reincarnation","name":"Reincarnation","description":"Passive: Once per battle upon death, resurrects with 100% HP and slows/stuns all enemies for 1.6s.","kind":"passive","unlockLevel":70,"unlockStar":5,"target":"self","trigger":"reincarnation","vfxId":"reincarnation"}],"primaryAttr":"str","dotaAttrs":{"str":22,"agi":16,"int":18,"strGain":3.2,"agiGain":1.7,"intGain":1.6}}]`);function Ti(s=Date.now()){let e=s>>>0||2654435769;const t=()=>{e=e+1831565813>>>0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296};return{next:t,int:(r,a)=>a<=r?r:r+Math.floor(t()*(a-r+1)),pick:r=>{if(r.length===0)throw new Error("Cannot pick from an empty array");const a=Math.floor(t()*r.length);return r[a]}}}const es=["weapon","helm","armor","boots"],eh={common:1,rare:1.55,epic:2.35,mythic:3.4},th={weapon:{names:{common:"Iron Broadblade",rare:"Phase Blade",epic:"Desolator Edge",mythic:"Divine Rapier Shard"},base:{atk:20,critChance:.025}},helm:{names:{common:"Ironwood Helm",rare:"Helm of Dominator",epic:"Hood of Defiance",mythic:"Satanic Crown"},base:{hp:165,def:7}},armor:{names:{common:"Chainmail Vest",rare:"Vanguard Plate",epic:"Crimson Guard",mythic:"Assault Cuirass"},base:{hp:230,def:11}},boots:{names:{common:"Boots of Speed",rare:"Power Treads",epic:"Arcane Greaves",mythic:"Boots of Travel"},base:{spd:9,atk:8,hp:70}}};function na(){return{weapon:null,helm:null,armor:null,boots:null}}function yi(s,e,t,n=1){const i=th[e],r=eh[t];return{id:s,name:i.names[t],slot:e,rarity:t,level:n,stats:{hp:i.base.hp?Math.round(i.base.hp*r):void 0,atk:i.base.atk?Math.round(i.base.atk*r):void 0,def:i.base.def?Math.round(i.base.def*r):void 0,spd:i.base.spd?Math.round(i.base.spd*(1+(r-1)*.45)):void 0,critChance:i.base.critChance?Number((i.base.critChance*(1+(r-1)*.4)).toFixed(3)):void 0}}}function nh(){const s=[yi("starter_weapon_rare","weapon","rare",1),yi("starter_armor_rare","armor","rare",1),yi("starter_helm_common","helm","common",1),yi("starter_boots_common","boots","common",1),yi("starter_weapon_common","weapon","common",1),yi("starter_armor_common","armor","common",1)];return Object.fromEntries(s.map(e=>[e.id,e]))}function ia(s,e){const t=1+Math.max(0,s.level-1)*e.gear.statScalePerLevel;return{hp:s.stats.hp?Math.round(s.stats.hp*t):0,atk:s.stats.atk?Math.round(s.stats.atk*t):0,def:s.stats.def?Math.round(s.stats.def*t):0,spd:s.stats.spd?Math.round(s.stats.spd*(1+(t-1)*.4)):0,critChance:s.stats.critChance?Number((s.stats.critChance*(1+(t-1)*.25)).toFixed(4)):0}}function Qs(s,e){const t=ia(s,e);return(t.hp??0)*.16+(t.atk??0)*2.5+(t.def??0)*2.2+(t.spd??0)*1.4+(t.critChance??0)*220}function Ko(s,e,t){const n={hp:0,atk:0,def:0,spd:0,critChance:0};for(const i of es){const r=s.gear?.[i];if(!r)continue;const a=e[r];if(!a)continue;const o=ia(a,t);n.hp+=o.hp??0,n.atk+=o.atk??0,n.def+=o.def??0,n.spd+=o.spd??0,n.critChance+=o.critChance??0}return n}function qo(s){const e=new Map;for(const[t,n]of Object.entries(s.owned))for(const i of es){const r=n.gear?.[i];r&&e.set(r,t)}return e}function ih(s,e,t){const n=s.owned[e],i=s.gearInventory[t];if(!n||!i)return{ok:!1,message:"Hero or gear piece not found."};for(const r of Object.values(s.owned))r.gear[i.slot]===t&&(r.gear[i.slot]=null);return n.gear[i.slot]=t,{ok:!0,message:`Equipped ${i.name} (${i.slot}).`}}function sh(s,e,t){const n=s.owned[e];return n?n.gear[t]?(n.gear[t]=null,{ok:!0,message:`Unequipped ${t} gear.`}):{ok:!1,message:"Slot is already empty."}:{ok:!1,message:"Hero not found."}}function rh(s,e,t){const n=s.owned[e];if(!n)return{ok:!1,message:"Hero not found.",equippedCount:0};const i=qo(s);let r=0;for(const a of es){const o=n.gear[a],l=o?s.gearInventory[o]:void 0,c=l?Qs(l,t):-1,u=Object.values(s.gearInventory).filter(h=>h.slot===a&&(!i.has(h.id)||i.get(h.id)===e)).sort((h,f)=>Qs(f,t)-Qs(h,t))[0];u&&Qs(u,t)>c&&(n.gear[a]=u.id,i.set(u.id,e),r+=1)}return{ok:r>0,message:r>0?`Auto-equipped ${r} best gear piece(s).`:"Already wearing best available gear.",equippedCount:r}}function Yo(s,e){return Math.round(e.gear.upgradeBaseGold*Math.pow(e.gear.upgradeGoldGrowth,Math.max(0,s-1)))}function Ed(s,e,t){const n=s.gearInventory[e];if(!n)return{ok:!1,message:"Gear item not found."};if(n.level>=t.gear.maxLevel)return{ok:!1,message:`${n.name} is already at max Lv ${t.gear.maxLevel}.`};const i=Yo(n.level,t);return s.gold<i?{ok:!1,message:`Need ${i} Gold to enhance ${n.name}.`}:(s.gold-=i,n.level+=1,{ok:!0,message:`Enhanced ${n.name} to Lv ${n.level}!`})}function Td(s,e=Ti(),t=`gear_${Date.now()}`){const n=e.pick(es),i=e.next();let r="common";s>=12?r=i<.18?"mythic":i<.65?"epic":"rare":s>=5?r=i<.28?"epic":i<.8?"rare":"common":r=i<.35?"rare":"common";const a=`${t}_${n}_${e.int(100,999)}`;return yi(a,n,r,1)}function Ks(s){return new Map(s.map(e=>[e.id,e]))}function Zo(s,e,t){return s.skills.filter(n=>e>=n.unlockLevel&&t>=n.unlockStar)}function qi(s,e=0){return`★${Math.max(1,s)}${e>0?"+":""}`}function Jo(s,e,t,n){const i=n.progression.maxSubTierByRarity[s]??0;if(e>=n.progression.maxStar&&t>=i)return null;let r=e,a=t;t<i?a=t+1:(r=e+1,a=0);const o=`${r}.${a}`,l=n.progression.copiesToAscendTier[o]??n.progression.copiesToAscend[String(r)]??2;return{nextStar:r,nextSubTier:a,copiesNeeded:l}}function ah(s,e,t,n){return Jo(s,e,t,n)===null}function Qo(s,e,t=0){const n=Math.max(1,Math.min(e.progression.maxStar,Math.floor(s))),i=Math.max(0,Math.min(1,Math.floor(t))),r=`${n}.${i}`;return e.progression.levelCapByTier[r]??e.progression.levelCapByStar[String(n)]??e.progression.maxLevel}function jo(s,e){const t=Math.max(0,s-1),{baseGold:n,goldGrowth:i,baseXp:r,xpGrowth:a}=e.progression.levelUpCost;return{gold:Math.round(n*Math.pow(i,t)),xp:Math.round(r*Math.pow(a,t))}}function oh(s,e,t){const n=t.progression.powerSpikeModifiers[s];return e<=35?n.early:e<=70?n.mid:n.late}function el(s){const e=Object.values(s.owned).map(n=>n.level).sort((n,i)=>i-n);if(e.length===0)return 1;const t=Math.min(4,e.length-1);return e[t]??1}function Yi(s,e,t){const n=s.owned[e];if(!n)return 1;if(s.resonatingSlots.includes(e)){const i=el(s);return Math.min(t.progression.maxLevel,Math.max(n.level,i))}return n.level}function Yl(s,e,t,n){if(!s.owned[e])return{ok:!1,message:"Unlock hero before placing in Resonating Crystal."};const i=s.resonatingSlots.indexOf(e);if(i!==-1)return s.resonatingSlots[i]=null,{ok:!0,message:"Removed hero from Resonating Crystal."};const r=t>=0&&t<n.progression.resonatingSlotCount?t:s.resonatingSlots.findIndex(a=>a===null);return r===-1?{ok:!1,message:"All Resonating Crystal slots are full. Remove one first."}:(s.resonatingSlots[r]=e,{ok:!0,message:`Synced hero to Resonating Crystal Lv ${el(s)}.`})}function ri(s,e,t,n,i=0,r){const a=Math.max(1,Math.min(n.progression.maxLevel,e)),o=Math.max(1,Math.min(n.progression.maxStar,t)),l=a-1,c=n.progression.levelGrowthPerLevel,u=(n.progression.starMultipliers[String(o)]??1)*(1+(i>0?n.progression.subTierMultiplierBonus:0)),h=oh(s.powerSpike,a,n);let f=s.stats.hp*(1+l*c.hp)*u*h+(r?.hp??0),m=s.stats.atk*(1+l*c.atk)*u*h+(r?.atk??0),v=s.stats.def*(1+l*c.def)*(1+(u-1)*.72)+(r?.def??0),g=s.stats.spd*(1+l*c.spd)*(1+(o-1)*.03)+(r?.spd??0),p=s.stats.critChance+(r?.critChance??0),x=s.stats.critMult,T=s.stats.energyGain,y=0,E=0,A=0,_=0,M=0,N=0,C=0,L=0,k=0,D=0;const R=Zo(s,a,o);for(const $ of R){const F=$.statMods;F&&(N+=F.hpPct??0,C+=F.atkPct??0,L+=F.defPct??0,k+=F.spdPct??0,p+=F.critChance??0,x+=F.critMult??0,D+=F.energyGainPct??0,y+=F.evasion??0,E+=F.lifesteal??0,A+=F.dmgReducePct??0,_+=F.reflectPct??0,M+=F.healBonusPct??0)}f=Math.round(f*(1+N)),m=Math.round(m*(1+C)),v=Math.round(v*(1+L)),g=Math.round(g*(1+k)),T=Number((T*(1+D)).toFixed(3)),p=Math.min(.85,Math.max(0,p)),y=Math.min(.55,Math.max(0,y)),A=Math.min(.55,Math.max(0,A));const B=Math.round(f*.14+m*2.5+v*2.2+g*1.1+p*220+R.length*65);return{maxHp:f,atk:m,def:v,spd:g,critChance:p,critMult:x,energyGain:T,evasion:y,lifesteal:E,dmgReducePct:A,reflectPct:_,healBonusPct:M,combatPower:B}}function Ja(s,e){const t={tank:0,dps:0,healer:0,control:0,aoe:0,support:0};for(const a of s)t[a.role]+=1;const n=Object.values(t).filter(a=>a>0).length,i=[],r=e.combat.synergies;return r.vanguard&&t.tank>=2&&i.push(r.vanguard),r.arcane_tempo&&t.support+t.control>=2&&i.push(r.arcane_tempo),r.sustaining_grace&&t.healer>=1&&t.tank>=1&&i.push(r.sustaining_grace),r.arcane_barrage&&t.aoe>=2&&i.push(r.arcane_barrage),r.precision_core&&t.dps>=2&&i.push(r.precision_core),r.tactical_balance&&n>=4&&i.push(r.tactical_balance),i}function Ir(s,e,t){const n=Ks(t),i=[];let r=0;for(const l of s.squad){if(!l)continue;const c=n.get(l),d=s.owned[l];if(!c||!d)continue;i.push(c);const u=Yi(s,l,e),h=Ko(d,s.gearInventory,e);r+=ri(c,u,d.star,e,d.subTier,h).combatPower}const a=Ja(i,e),o=1+a.length*.06;return{totalPower:Math.round(r*o),synergies:a}}function Zl(s,e,t,n){const i=s.owned[e];if(!i)return{ok:!1,message:"Unit is not unlocked yet."};const r=Qo(i.star,n,i.subTier);if(i.level>=r)return{ok:!1,message:`Level capped at Lv ${r} for ${qi(i.star,i.subTier)}. Ascend to unlock higher levels.`};let a=0;for(let o=0;o<t&&!(i.level>=r);o++){const l=jo(i.level,n);if(s.gold<l.gold||s.xp<l.xp){if(a===0)return{ok:!1,message:`Need ${l.gold} Gold and ${l.xp} XP to reach Lv ${i.level+1}.`};break}s.gold-=l.gold,s.xp-=l.xp,i.level+=1,a+=1}return{ok:!0,message:`Leveled up to Lv ${i.level}.`,levelsGained:a}}function lh(s,e,t,n){const i=s.owned[e];if(!i)return{ok:!1,message:"Unit is not unlocked yet."};const r=n?.find(c=>c.id===e)?.rarity??"SR",a=Jo(r,i.star,i.subTier,t);if(!a)return{ok:!1,message:`Unit is already at maximum ${qi(i.star,i.subTier)} ascension.`};if(i.copies<a.copiesNeeded)return{ok:!1,message:`Need ${a.copiesNeeded} spare copies (have ${i.copies}).`};i.copies-=a.copiesNeeded,i.star=a.nextStar,i.subTier=a.nextSubTier;const o=Qo(i.star,t,i.subTier);return{ok:!0,message:`Ascended to ${qi(i.star,i.subTier)}! Level cap raised to Lv ${o}.`,newStar:i.star,newSubTier:i.subTier}}function ch(s,e,t){const n=s.owned[e];if(!n)return{ok:!1,message:"Unit is not unlocked."};const i=Object.values(n.gear??{}).some(Boolean);if(n.level<=1&&!i)return{ok:!1,message:"Hero is already Lv 1 with no gear equipped."};const r=t.progression.resetHeroCostGold;if(s.gold<r)return{ok:!1,message:`Need ${r} Gold to reset hero.`};let a=0,o=0;for(let l=1;l<n.level;l++){const c=jo(l,t);a+=c.gold,o+=c.xp}return s.gold=s.gold-r+a,s.xp+=o,n.level=1,n.gear=na(),{ok:!0,message:`Reset hero to Lv 1! Refunded +${a.toLocaleString()} Gold, +${o.toLocaleString()} XP, and unequipped gear.`,refundedGold:a,refundedXp:o}}const dh=1,uh="ancient_clash_afk_save_v1",hh=5,fh=[0,1],ph=[2,3,4],mh={tickMs:100,maxDurationSec:90,maxEnergy:100,energyPerAttack:18,energyOnHitTaken:8,armorFormulaK:100,synergies:{vanguard:{id:"vanguard",name:"Iron Vanguard",description:"2+ Tanks: +14% DEF and +10% Max HP to all allies.",bonus:{defPct:.14,hpPct:.1}},arcane_tempo:{id:"arcane_tempo",name:"Arcane Tempo",description:"2+ Support or Control: +18% Energy Gain to all allies.",bonus:{energyGain:.18}},sustaining_grace:{id:"sustaining_grace",name:"Sustaining Grace",description:"Tank + Healer: +15% Heal Power and +8% Max HP to all allies.",bonus:{healPower:.15,hpPct:.08}},arcane_barrage:{id:"arcane_barrage",name:"Spellstorm Barrage",description:"2+ AoE Casters: +14% Skill Damage to all allies.",bonus:{skillPower:.14}},precision_core:{id:"precision_core",name:"Precision Core",description:"2+ DPS: +10% Crit Chance and +15% Crit Damage to all allies.",bonus:{critChance:.1,critMult:.15}},tactical_balance:{id:"tactical_balance",name:"Five-Role Discipline",description:"4+ Distinct Roles: +12% ATK, +12% HP, and +10% SPD.",bonus:{atkPct:.12,hpPct:.12,spdPct:.1}}}},gh={maxLevel:140,maxStar:5,maxSubTierByRarity:{R:0,SR:1,SSR:1,UR:1},subTierMultiplierBonus:.11,levelCapByStar:{1:30,2:50,3:75,4:95,5:125},levelCapByTier:{"1.0":30,"1.1":40,"2.0":50,"2.1":60,"3.0":75,"3.1":85,"4.0":95,"4.1":110,"5.0":125,"5.1":140},levelGrowthPerLevel:{hp:.075,atk:.065,def:.055,spd:.004},starMultipliers:{1:1,2:1.24,3:1.54,4:1.92,5:2.38},powerSpikeModifiers:{fodder:{early:1,mid:.95,late:.9},early:{early:1.1,mid:1.04,late:1},mid:{early:.98,mid:1.08,late:1.05},late:{early:.92,mid:1.03,late:1.14}},copiesToAscend:{2:2,3:4,4:8,5:14},copiesToAscendTier:{"1.1":1,"2.0":2,"2.1":2,"3.0":4,"3.1":4,"4.0":6,"4.1":6,"5.0":10,"5.1":12},resetHeroCostGold:0,resonatingSlotCount:5,levelUpCost:{baseGold:60,goldGrowth:1.13,baseXp:40,xpGrowth:1.14}},_h={ticketCostSingle:1,ticketCostTen:10,goldPerTicket:250,wishlistWeight:.65,wishlistLimits:{SR:3,SSR:3,UR:2},rates:{R:.6,SR:.28,SSR:.095,UR:.025},pity:{srOrHigherEvery:10,ssrPityThreshold:30,urPityThreshold:80},overflowShardsByRarity:{R:10,SR:45,SSR:180,UR:600}},vh={maxLevel:10,upgradeBaseGold:120,upgradeGoldGrowth:1.45,statScalePerLevel:.18},xh={ladder:{R_TO_SR:{from:"R",to:"SR",cost:100,output:1},SR_TO_SSR:{from:"SR",to:"SSR",cost:10,output:1},SSR_TO_UR:{from:"SSR",to:"UR",cost:10,output:1}},shardShop:{SR:150,SSR:600,UR:2e3,TICKET:80}},Sh={maxOfflineHours:12,baseGoldPerMinute:42,goldPerStage:16,baseXpPerMinute:34,xpPerStage:13,ticketEveryMinutesBase:25,ticketMinIntervalMinutes:8,shardPerHourBase:12,shardPerHourPerStage:3},yh={ownedUnits:["axe","melee_creep","ogre_magi","crystal_maiden","dazzle","ranged_creep"],squad:["axe","melee_creep","ogre_magi","crystal_maiden","dazzle"],gold:1200,xp:800,tickets:15,shards:100},Mh=[{stage:1,name:"Radiant Safe Lane",zone:"Lane Skirmish",enemies:[{unitId:"melee_creep",level:1,star:1},{unitId:"melee_creep",level:1,star:1},{unitId:"ranged_creep",level:1,star:1},{unitId:"ranged_creep",level:1,star:1},{unitId:"siege_cart",level:1,star:1}],firstClearGold:250,firstClearTickets:2,clearGold:90,clearXp:65},{stage:2,name:"Small Camp Ambush",zone:"Jungle Edge",enemies:[{unitId:"melee_creep",level:3,star:1},{unitId:"alpha_wolf",level:3,star:1},{unitId:"ranged_creep",level:3,star:1},{unitId:"ranged_creep",level:3,star:1},{unitId:"siege_cart",level:3,star:1}],firstClearGold:320,firstClearTickets:2,clearGold:115,clearXp:85},{stage:3,name:"Wolf Pack Den",zone:"Medium Camp",enemies:[{unitId:"centaur_brute",level:5,star:1},{unitId:"alpha_wolf",level:5,star:1},{unitId:"alpha_wolf",level:5,star:1},{unitId:"ranged_creep",level:5,star:1},{unitId:"siege_cart",level:5,star:1}],firstClearGold:400,firstClearTickets:2,clearGold:140,clearXp:105},{stage:4,name:"Centaur Stomping Ground",zone:"Large Camp",enemies:[{unitId:"centaur_brute",level:8,star:1},{unitId:"centaur_brute",level:8,star:1},{unitId:"alpha_wolf",level:8,star:1},{unitId:"ranged_creep",level:8,star:1},{unitId:"siege_cart",level:8,star:1}],firstClearGold:480,firstClearTickets:3,clearGold:170,clearXp:125},{stage:5,name:"Ancient Granite Altar",zone:"Ancient Camp",enemies:[{unitId:"ancient_golem",level:11,star:2},{unitId:"centaur_brute",level:11,star:1},{unitId:"alpha_wolf",level:11,star:2},{unitId:"siege_cart",level:11,star:2},{unitId:"ogre_magi",level:11,star:1}],firstClearGold:600,firstClearTickets:5,clearGold:210,clearXp:155},{stage:6,name:"River Bounty Rune",zone:"River Crossing",enemies:[{unitId:"axe",level:14,star:2},{unitId:"ancient_golem",level:14,star:2},{unitId:"crystal_maiden",level:14,star:1},{unitId:"lina",level:14,star:1},{unitId:"witch_doctor",level:14,star:1}],firstClearGold:720,firstClearTickets:3,clearGold:250,clearXp:185},{stage:7,name:"Frostfire Ridge",zone:"Mid River",enemies:[{unitId:"centaur_warrunner",level:18,star:2},{unitId:"mars",level:18,star:2},{unitId:"jakiro",level:18,star:2},{unitId:"crystal_maiden",level:18,star:2},{unitId:"dazzle",level:18,star:2}],firstClearGold:850,firstClearTickets:3,clearGold:295,clearXp:220},{stage:8,name:"Dire Watchtower",zone:"Dire Outpost",enemies:[{unitId:"abaddon",level:22,star:2},{unitId:"axe",level:22,star:2},{unitId:"lina",level:22,star:2},{unitId:"witch_doctor",level:22,star:2},{unitId:"jakiro",level:22,star:2}],firstClearGold:1e3,firstClearTickets:4,clearGold:345,clearXp:260},{stage:9,name:"Shattered Barracks",zone:"Dire Tier-2",enemies:[{unitId:"tidehunter",level:26,star:2},{unitId:"centaur_warrunner",level:26,star:2},{unitId:"sniper",level:26,star:2},{unitId:"omniknight",level:26,star:2},{unitId:"crystal_maiden",level:26,star:3}],firstClearGold:1200,firstClearTickets:4,clearGold:400,clearXp:300},{stage:10,name:"Roshan's Cavern Gate",zone:"Roshan Pit",enemies:[{unitId:"mars",level:31,star:3},{unitId:"magnus",level:31,star:2},{unitId:"juggernaut",level:31,star:2},{unitId:"luna",level:31,star:2},{unitId:"dazzle",level:31,star:3}],firstClearGold:1500,firstClearTickets:6,clearGold:470,clearXp:350},{stage:11,name:"Plague Bastion",zone:"Deep Jungle",enemies:[{unitId:"tidehunter",level:36,star:3},{unitId:"abaddon",level:36,star:3},{unitId:"necrophos",level:36,star:2},{unitId:"witch_doctor",level:36,star:3},{unitId:"sniper",level:36,star:3}],firstClearGold:1750,firstClearTickets:4,clearGold:540,clearXp:400},{stage:12,name:"Silvermoon Shrine",zone:"Ancient Path",enemies:[{unitId:"omniknight",level:41,star:3},{unitId:"magnus",level:41,star:3},{unitId:"luna",level:41,star:3},{unitId:"enigma",level:41,star:2},{unitId:"lina",level:41,star:3}],firstClearGold:2050,firstClearTickets:4,clearGold:620,clearXp:460},{stage:13,name:"Singularity Bridge",zone:"High Ground",enemies:[{unitId:"tidehunter",level:47,star:3},{unitId:"juggernaut",level:47,star:3},{unitId:"enigma",level:47,star:3},{unitId:"necrophos",level:47,star:3},{unitId:"omniknight",level:47,star:3}],firstClearGold:2400,firstClearTickets:5,clearGold:710,clearXp:530},{stage:14,name:"Veil of Shadows",zone:"Dire High Ground",enemies:[{unitId:"abaddon",level:53,star:4},{unitId:"phantom_assassin",level:53,star:2},{unitId:"drow_ranger",level:53,star:2},{unitId:"dazzle",level:53,star:4},{unitId:"jakiro",level:53,star:4}],firstClearGold:2800,firstClearTickets:5,clearGold:810,clearXp:600},{stage:15,name:"Keen Clockwork Foundry",zone:"Inner Citadel",enemies:[{unitId:"centaur_warrunner",level:59,star:4},{unitId:"magnus",level:59,star:4},{unitId:"tinker",level:59,star:3},{unitId:"sniper",level:59,star:4},{unitId:"omniknight",level:59,star:4}],firstClearGold:3300,firstClearTickets:8,clearGold:920,clearXp:680},{stage:16,name:"Chrono Rift",zone:"Sanctum Rim",enemies:[{unitId:"wraith_king",level:66,star:3},{unitId:"faceless_void",level:66,star:3},{unitId:"enigma",level:66,star:4},{unitId:"luna",level:66,star:4},{unitId:"witch_doctor",level:66,star:4}],firstClearGold:3900,firstClearTickets:6,clearGold:1050,clearXp:780},{stage:17,name:"Arsenal of the Magus",zone:"Sanctum Court",enemies:[{unitId:"tidehunter",level:73,star:4},{unitId:"mars",level:73,star:4},{unitId:"invoker",level:73,star:3},{unitId:"tinker",level:73,star:4},{unitId:"necrophos",level:73,star:4}],firstClearGold:4600,firstClearTickets:6,clearGold:1200,clearXp:890},{stage:18,name:"Bone Throne Bastion",zone:"Throne Steps",enemies:[{unitId:"wraith_king",level:80,star:4},{unitId:"axe",level:80,star:5},{unitId:"phantom_assassin",level:80,star:4},{unitId:"drow_ranger",level:80,star:4},{unitId:"omniknight",level:80,star:5}],firstClearGold:5400,firstClearTickets:7,clearGold:1360,clearXp:1010},{stage:19,name:"Twin Ancients Vanguard",zone:"Inner Sanctum",enemies:[{unitId:"wraith_king",level:88,star:5},{unitId:"faceless_void",level:88,star:4},{unitId:"invoker",level:88,star:4},{unitId:"enigma",level:88,star:5},{unitId:"dazzle",level:88,star:5}],firstClearGold:6400,firstClearTickets:8,clearGold:1550,clearXp:1150},{stage:20,name:"Heart of the Ancient",zone:"Ancient Core",enemies:[{unitId:"wraith_king",level:95,star:5},{unitId:"faceless_void",level:95,star:5},{unitId:"phantom_assassin",level:95,star:5},{unitId:"invoker",level:95,star:5},{unitId:"drow_ranger",level:95,star:5}],firstClearGold:8e3,firstClearTickets:12,clearGold:1800,clearXp:1350}],bh={version:dh,storageKey:uh,squadSize:hh,frontlineSlots:fh,backlineSlots:ph,combat:mh,progression:gh,summon:_h,gear:vh,exchange:xh,afk:Sh,starter:yh,stages:Mh},Jl=["R","SR","SSR","UR"],Eh=["R_TO_SR","SR_TO_SSR","SSR_TO_UR"];function Th(){return structuredClone(bh)}function Kn(s,e,t,n){return typeof s!="number"||!Number.isFinite(s)?e:Math.max(t,Math.min(n,Math.round(s)))}function In(s,e,t,n){return typeof s!="number"||!Number.isFinite(s)?e:Math.max(t,Math.min(n,s))}function Ds(s){const e=Th();if(!s)return e;if(s.exchangeLadder)for(const t of Eh){const n=s.exchangeLadder[t];n&&(e.exchange.ladder[t].cost=Kn(n.cost,e.exchange.ladder[t].cost,1,9999),e.exchange.ladder[t].output=Kn(n.output,e.exchange.ladder[t].output,1,50))}if(s.summonRates){const t={R:In(s.summonRates.R,e.summon.rates.R,0,1),SR:In(s.summonRates.SR,e.summon.rates.SR,0,1),SSR:In(s.summonRates.SSR,e.summon.rates.SSR,0,1),UR:In(s.summonRates.UR,e.summon.rates.UR,0,1)},n=Jl.reduce((i,r)=>i+t[r],0);if(n>0)for(const i of Jl)e.summon.rates[i]=Number((t[i]/n).toFixed(6))}return s.summonPity&&(e.summon.pity.srOrHigherEvery=Kn(s.summonPity.srOrHigherEvery,e.summon.pity.srOrHigherEvery,2,50),e.summon.pity.ssrPityThreshold=Kn(s.summonPity.ssrPityThreshold,e.summon.pity.ssrPityThreshold,5,150),e.summon.pity.urPityThreshold=Kn(s.summonPity.urPityThreshold,e.summon.pity.urPityThreshold,10,300)),s.combat&&(e.combat.armorFormulaK=Kn(s.combat.armorFormulaK,e.combat.armorFormulaK,20,500),e.combat.maxDurationSec=Kn(s.combat.maxDurationSec,e.combat.maxDurationSec,20,300)),s.afk&&(e.afk.maxOfflineHours=In(s.afk.maxOfflineHours,e.afk.maxOfflineHours,1,72),e.afk.baseGoldPerMinute=In(s.afk.baseGoldPerMinute,e.afk.baseGoldPerMinute,5,5e3),e.afk.baseXpPerMinute=In(s.afk.baseXpPerMinute,e.afk.baseXpPerMinute,5,5e3)),s.wishlistWeight!==void 0&&(e.summon.wishlistWeight=In(s.wishlistWeight,e.summon.wishlistWeight,.1,1)),s.resetHeroCostGold!==void 0&&(e.progression.resetHeroCostGold=Kn(s.resetHeroCostGold,e.progression.resetHeroCostGold,0,1e5)),s.subTierMultiplierBonus!==void 0&&(e.progression.subTierMultiplierBonus=In(s.subTierMultiplierBonus,e.progression.subTierMultiplierBonus,0,.5)),e}function Ah(s){return JSON.stringify(s,null,2)}function tl(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis&&globalThis.localStorage)return globalThis.localStorage}catch{return null}return null}function Ls(s,e,t=Date.now()){const n=new Set(e.map(o=>o.id)),i={};for(const o of s.starter.ownedUnits)n.has(o)&&(i[o]={unitId:o,level:1,star:1,subTier:0,copies:0,gear:na()});const r=Array.from({length:s.squadSize},(o,l)=>{const c=s.starter.squad[l];return c&&i[c]?c:null}),a=nh();return i.axe&&(i.axe.gear.weapon="starter_weapon_rare",i.axe.gear.armor="starter_armor_rare"),{version:s.version,gold:s.starter.gold,xp:s.starter.xp,tickets:s.starter.tickets,shards:s.starter.shards,currentStage:1,highestClearedStage:0,lastAfkClaimAt:t,battleSpeed:1,autoNextStage:!1,pity:{sinceSr:0,sinceSsr:0,sinceUr:0,totalPulls:0},owned:i,squad:r,gearInventory:a,resonatingSlots:Array.from({length:s.progression.resonatingSlotCount},()=>null),wishlist:{SR:[],SSR:[],UR:[]},rulesOverrides:{},customUnitAssets:{}}}function Ot(s,e,t=0){return typeof s!="number"||!Number.isFinite(s)?e:Math.max(t,s)}function wh(s,e,t,n=Date.now()){const i=Ls(e,t,n);if(!s||typeof s!="object")return i;const r=s,a=new Set(t.map(p=>p.id)),o=new Map(t.map(p=>[p.id,p])),l={};if(r.gearInventory&&typeof r.gearInventory=="object")for(const[p,x]of Object.entries(r.gearInventory))!x||typeof x!="object"||es.includes(x.slot)&&(l[p]={id:p,name:typeof x.name=="string"?x.name:"Forged Gear",slot:x.slot,rarity:x.rarity??"common",level:Math.max(1,Math.min(e.gear.maxLevel,Math.floor(Ot(x.level,1,1)))),stats:x.stats&&typeof x.stats=="object"?x.stats:{}});Object.keys(l).length===0&&Object.assign(l,i.gearInventory);const c={};if(r.owned&&typeof r.owned=="object")for(const[p,x]of Object.entries(r.owned)){if(!a.has(p)||!x||typeof x!="object")continue;const T=Math.max(1,Math.min(e.progression.maxStar,Math.floor(Ot(x.star,1,1)))),y=o.get(p),E=y?e.progression.maxSubTierByRarity[y.rarity]:0,A=Math.max(0,Math.min(E,Math.floor(Ot(x.subTier,0,0)))),_=Math.max(1,Math.min(e.progression.maxLevel,Math.floor(Ot(x.level,1,1)))),M=Math.floor(Ot(x.copies,0,0)),N=na();if(x.gear&&typeof x.gear=="object")for(const C of es){const L=x.gear[C];typeof L=="string"&&l[L]&&l[L].slot===C&&(N[C]=L)}c[p]={unitId:p,level:_,star:T,subTier:A,copies:M,gear:N}}Object.keys(c).length===0&&Object.assign(c,i.owned);const d=new Set,u=Array.from({length:e.squadSize},(p,x)=>{const T=Array.isArray(r.squad)?r.squad[x]:i.squad[x];return typeof T=="string"&&c[T]&&!d.has(T)?(d.add(T),T):null});d.size===0&&Object.keys(c).slice(0,e.squadSize).forEach((x,T)=>{u[T]=x});const h=new Set,f=Array.from({length:e.progression.resonatingSlotCount},(p,x)=>{const T=Array.isArray(r.resonatingSlots)?r.resonatingSlots[x]:null;return typeof T=="string"&&c[T]&&!h.has(T)?(h.add(T),T):null}),m=(p,x)=>{if(!Array.isArray(x))return[];const T=e.summon.wishlistLimits[p],y=x.filter(E=>typeof E=="string"&&o.get(E)?.rarity===p);return Array.from(new Set(y)).slice(0,T)},v={SR:m("SR",r.wishlist?.SR),SSR:m("SSR",r.wishlist?.SSR),UR:m("UR",r.wishlist?.UR)},g={};if(r.customUnitAssets&&typeof r.customUnitAssets=="object")for(const[p,x]of Object.entries(r.customUnitAssets))!a.has(p)||!x||typeof x!="object"||(g[p]={portraitUrl:typeof x.portraitUrl=="string"?x.portraitUrl:"",spriteUrl:typeof x.spriteUrl=="string"?x.spriteUrl:""});return{version:e.version,gold:Math.floor(Ot(r.gold,i.gold,0)),xp:Math.floor(Ot(r.xp,i.xp,0)),tickets:Math.floor(Ot(r.tickets,i.tickets,0)),shards:Math.floor(Ot(r.shards,i.shards,0)),currentStage:Math.max(1,Math.floor(Ot(r.currentStage,1,1))),highestClearedStage:Math.max(0,Math.floor(Ot(r.highestClearedStage,0,0))),lastAfkClaimAt:Ot(r.lastAfkClaimAt,n,0),battleSpeed:r.battleSpeed===2?2:1,autoNextStage:!!r.autoNextStage,pity:{sinceSr:Math.floor(Ot(r.pity?.sinceSr,0,0)),sinceSsr:Math.floor(Ot(r.pity?.sinceSsr,0,0)),sinceUr:Math.floor(Ot(r.pity?.sinceUr,0,0)),totalPulls:Math.floor(Ot(r.pity?.totalPulls,0,0))},owned:c,squad:u,gearInventory:l,resonatingSlots:f,wishlist:v,rulesOverrides:r.rulesOverrides&&typeof r.rulesOverrides=="object"?r.rulesOverrides:{},customUnitAssets:g}}function Ch(s,e,t=tl(),n=Date.now()){if(!t)return Ls(s,e,n);try{const i=t.getItem(s.storageKey);if(!i)return Ls(s,e,n);const r=JSON.parse(i);return wh(r,s,e,n)}catch{return Ls(s,e,n)}}function Ad(s,e,t=tl()){if(!t)return!1;try{return t.setItem(e.storageKey,JSON.stringify(s)),!0}catch{return!1}}function Rh(s,e,t=tl(),n=Date.now()){try{t?.removeItem(s.storageKey)}catch{}const i=Ls(s,e,n);return Ad(i,s,t),i}function ps(s,e,t){const n=Math.max(1,Math.floor(s)),i=e.stages.find(c=>c.stage===n);if(i)return i;const r=n-e.stages.length,a=e.stages[(n-1)%e.stages.length]??e.stages[0],o=t.filter(c=>c.rarity!=="R").map(c=>c.id),l=(a?.enemies??[]).map((c,d)=>({unitId:o[(n+d)%o.length]??c.unitId,level:Math.min(e.progression.maxLevel,95+Math.floor(r/2)),star:e.progression.maxStar}));return{stage:n,name:`Ancient Endless Wave ${r}`,zone:"Endless Sanctum",enemies:l,firstClearGold:8e3+r*900,firstClearTickets:5,clearGold:1800+r*180,clearXp:1350+r*140}}function Gr(s,e,t){const n=t.afk.maxOfflineHours*3600,i=Math.max(0,Math.floor((e-s.lastAfkClaimAt)/1e3)),r=i>=n,a=Math.min(i,n),o=a/60,l=a/3600,c=Math.max(1,s.highestClearedStage+1),d=t.afk.baseGoldPerMinute+(c-1)*t.afk.goldPerStage,u=t.afk.baseXpPerMinute+(c-1)*t.afk.xpPerStage,h=Math.max(t.afk.ticketMinIntervalMinutes,t.afk.ticketEveryMinutesBase-Math.floor(c*.7)),f=t.afk.shardPerHourBase+(c-1)*t.afk.shardPerHourPerStage;return{elapsedSec:a,capped:r,gold:Math.floor(o*d),xp:Math.floor(o*u),shards:Math.floor(l*f),tickets:Math.floor(o/h)}}function Lh(s,e,t){const n=Gr(s,e,t);return s.gold+=n.gold,s.xp+=n.xp,s.shards+=n.shards,s.tickets+=n.tickets,s.lastAfkClaimAt=e,n}function Ph(){return{hpPct:0,atkPct:0,defPct:0,spdPct:0,energyGainPct:0,lifesteal:0,rangedAtkPct:0,rangedSpdPct:0,enemySpdPct:0,healPowerPct:0,skillPowerPct:0,critChance:0,critMult:0}}function Ql(s,e){const t=Ph();for(const n of e)t.hpPct+=n.bonus.hpPct??0,t.atkPct+=n.bonus.atkPct??0,t.defPct+=n.bonus.defPct??0,t.spdPct+=n.bonus.spdPct??0,t.energyGainPct+=n.bonus.energyGain??0,t.healPowerPct+=n.bonus.healPower??0,t.skillPowerPct+=n.bonus.skillPower??0,t.critChance+=n.bonus.critChance??0,t.critMult+=n.bonus.critMult??0;for(const n of s)for(const i of n.unlocked){const r=i.auraMods;r&&(r.rangedOnly?(t.rangedAtkPct+=r.atkPct??0,t.rangedSpdPct+=r.spdPct??0):(t.hpPct+=r.hpPct??0,t.atkPct+=r.atkPct??0,t.defPct+=r.defPct??0,t.spdPct+=r.spdPct??0),t.energyGainPct+=r.energyGainPct??0,t.lifesteal+=r.lifesteal??0,t.enemySpdPct+=r.enemySpdPct??0)}return t}function Nn(s,e,t){return Math.max(e,Math.min(t,s))}class Ih{rules;rng;units;events=[];playerSynergies;enemySynergies;autoCastPlayer=!0;tick=0;timeSec=0;finished=!1;winner="draw";buffSeq=0;constructor(e,t,n,i,r=1337){this.rules=i,this.rng=Ti(r);const a=Ks(n),o=f=>f.map(m=>{const v=a.get(m.unitId);return v?{input:m,def:v,unlocked:Zo(v,m.level,m.star)}:null}).filter(m=>m!==null),l=o(e),c=o(t);this.playerSynergies=Ja(l.map(f=>f.def),i),this.enemySynergies=Ja(c.map(f=>f.def),i);const d=Ql(l,this.playerSynergies),u=Ql(c,this.enemySynergies),h=(f,m,v,g)=>m.map(p=>{const x=ri(p.def,p.input.level,p.input.star,i,p.input.subTier??0,p.input.gearBonus),T=p.def.range==="ranged",y=Math.max(1,Math.round(x.maxHp*(1+v.hpPct))),E=Math.max(1,Math.round(x.atk*(1+v.atkPct+(T?v.rangedAtkPct:0)))),A=Math.max(0,Math.round(x.def*(1+v.defPct))),_=Math.max(35,Math.round(x.spd*(1+v.spdPct+(T?v.rangedSpdPct:0)+g.enemySpdPct))),M=Math.max(.4,x.energyGain*(1+v.energyGainPct)),N=L=>p.unlocked.some(k=>k.trigger===L),C=this.calcAttackInterval(_);return{uid:`${f}_${p.input.slot}_${p.def.id}`,team:f,slot:p.input.slot,isFrontline:i.frontlineSlots.includes(p.input.slot),unitId:p.def.id,name:p.def.name,rarity:p.def.rarity,role:p.def.role,range:p.def.range,level:p.input.level,star:p.input.star,hp:y,maxHp:y,shield:0,atk:E,def:A,spd:_,critChance:Nn(x.critChance+v.critChance,0,.9),critMult:x.critMult+v.critMult,energy:0,maxEnergy:i.combat.maxEnergy,energyGain:M,evasion:x.evasion,lifesteal:Nn(x.lifesteal+v.lifesteal,0,.65),dmgReducePct:x.dmgReducePct,reflectPct:x.reflectPct,healBonusPct:x.healBonusPct+v.healPowerPct,skillPowerBonus:v.skillPowerPct,stunRemainingSec:0,frozenRemainingSec:0,tauntRemainingSec:0,tauntTargetUid:null,attackCooldownSec:Number((C*(.35+p.input.slot*.08)).toFixed(2)),basicAttackCount:0,helixHitCounter:0,cullingArmorStacks:0,invulnerableSec:0,knockupSec:0,blinkTargetUid:null,fierySoulStacks:0,reincarnationAvailable:N("reincarnation"),shallowGraveAvailable:N("shallow_grave"),borrowedTimeAvailable:N("borrowed_time"),unlockedSkills:p.unlocked,buffs:[],debuffs:[],damageDealt:0,healingDone:0,damageTaken:0,alive:!0}});this.units=[...h("player",l,d,u),...h("enemy",c,u,d)],this.checkOutcome()}calcAttackInterval(e){return Nn(1.6/Math.max(.35,e/100),.42,2.3)}getModSum(e,t){let n=0;for(const i of e.buffs)i.stat===t&&(n+=i.amount);for(const i of e.debuffs)i.stat===t&&(n+=i.amount);return n}getEffectiveAtk(e){const t=e.fierySoulStacks*.1,n=1+this.getModSum(e,"atkPct")+t;return Math.max(1,Math.round(e.atk*Math.max(.35,n)))}getEffectiveDef(e){const t=1+this.getModSum(e,"defPct"),n=e.def*Math.max(.2,t)+e.cullingArmorStacks*10;return Math.max(0,Math.round(n))}getEffectiveSpd(e){const t=e.fierySoulStacks*.14,n=1+this.getModSum(e,"spdPct")+t;return Math.max(30,Math.round(e.spd*Math.max(.35,n)))}getEffectiveDmgReduce(e){return Nn(e.dmgReducePct+this.getModSum(e,"dmgReducePct"),0,.7)}aliveUnits(e){return this.units.filter(t=>t.team===e&&t.alive)}emit(e){this.events.push({tick:this.tick,timeSec:Number(this.timeSec.toFixed(1)),...e})}gainEnergy(e,t){e.alive&&(e.energy=Nn(e.energy+t*e.energyGain,0,e.maxEnergy))}applyBuffOrDebuff(e,t,n,i){const r=i?e.buffs:e.debuffs,a=r.find(o=>o.sourceId===t&&o.stat===n.stat);if(a){a.amount=n.amount,a.remainingSec=n.durationSec;return}this.buffSeq+=1,r.push({id:`mod_${this.buffSeq}`,sourceId:t,stat:n.stat,amount:n.amount,remainingSec:n.durationSec})}selectBasicTarget(e){const t=this.aliveUnits(e.team==="player"?"enemy":"player");if(t.length===0)return null;if(e.tauntRemainingSec>0&&e.tauntTargetUid){const i=t.find(r=>r.uid===e.tauntTargetUid);if(i)return i}const n=t.filter(i=>i.isFrontline);return e.range==="melee"&&n.length>0||n.length>0?n[0]??null:t[0]??null}resolveSkillTargets(e,t){const n=e.team==="player"?"enemy":"player",i=this.aliveUnits(n),r=this.aliveUnits(e.team);switch(t.target){case"self":return[e];case"all_allies":return r;case"lowest_hp_ally":{if(r.length===0)return[];const a=[...r].sort((o,l)=>o.hp/o.maxHp-l.hp/l.maxHp);return a[0]?[a[0]]:[]}case"all_enemies":return i;case"frontline":{const a=i.filter(o=>o.isFrontline);return a.length>0?a:i.slice(0,2)}case"lowest_hp_enemy":{if(i.length===0)return[];const a=[...i].sort((o,l)=>o.hp/o.maxHp-l.hp/l.maxHp);return a[0]?[a[0]]:[]}case"highest_atk_enemy":{if(i.length===0)return[];const a=[...i].sort((o,l)=>this.getEffectiveAtk(l)-this.getEffectiveAtk(o));return a[0]?[a[0]]:[]}case"random_enemies":{const a=Math.min(i.length,t.targetCount??1),o=[...i],l=[];for(let c=0;c<a;c++){const d=this.rng.int(0,o.length-1),u=o.splice(d,1)[0];u&&l.push(u)}return l}case"single_enemy":default:{const a=this.selectBasicTarget(e);return a?[a]:[]}}}applyHeal(e,t,n,i){if(!t.alive)return;const r=Math.max(1,Math.round(n*(1+e.healBonusPct))),a=t.hp;t.hp=Math.min(t.maxHp,t.hp+r);const o=t.hp-a;e.healingDone+=o,o>0&&this.emit({kind:"heal",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:t.uid,targetName:t.name,targetTeam:t.team,amount:o,label:i})}tryShallowGrave(e){const n=this.aliveUnits(e.team).find(i=>i.shallowGraveAvailable);return n?(n.shallowGraveAvailable=!1,e.hp=Math.max(1,Math.round(e.maxHp*.22)),this.emit({kind:"proc",sourceUid:n.uid,sourceName:n.name,sourceTeam:n.team,targetUid:e.uid,targetName:e.name,targetTeam:e.team,amount:e.hp,label:"Shallow Grave",vfxId:"shallow_grave"}),!0):!1}handleUnitDeath(e,t){if(e.reincarnationAvailable){e.reincarnationAvailable=!1,e.hp=e.maxHp,e.shield=0,e.stunRemainingSec=0,e.frozenRemainingSec=0,this.emit({kind:"revive",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:e.uid,targetName:e.name,targetTeam:e.team,amount:e.maxHp,label:"Reincarnation",vfxId:"reincarnation"});const n=this.aliveUnits(e.team==="player"?"enemy":"player");for(const i of n)i.stunRemainingSec=Math.max(i.stunRemainingSec,1.6);return}e.alive=!1,e.hp=0,this.emit({kind:"death",sourceUid:t.uid,sourceName:t.name,sourceTeam:t.team,targetUid:e.uid,targetName:e.name,targetTeam:e.team,label:`${e.name} defeated`})}dealDamage(e,t,n,i){if(!t.alive)return 0;if(t.invulnerableSec>0)return this.emit({kind:"miss",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:t.uid,targetName:t.name,targetTeam:t.team,label:"Invulnerable"}),0;if(i.canEvade&&t.evasion>0&&this.rng.next()<t.evasion)return this.emit({kind:"miss",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:t.uid,targetName:t.name,targetTeam:t.team,label:"Evaded"}),0;let r=!1,a=n;(i.forceCrit||i.canCrit&&this.rng.next()<e.critChance)&&(r=!0,a*=e.critMult);const o=this.getEffectiveDef(t)*(1-Nn(i.ignoreDefPct??0,0,1)),l=Math.max(20,this.rules.combat.armorFormulaK),c=Nn(o/(o+l),0,.75),d=this.getEffectiveDmgReduce(t),u=Math.max(1,Math.round(a*(1-c)*(1-d)));let h=u;if(t.shield>0){const m=Math.min(t.shield,h);t.shield-=m,h-=m}t.hp=Math.max(0,t.hp-h),e.damageDealt+=u,t.damageTaken+=h;const f=e.unitId==="phantom_assassin"&&r?i.vfxId??"coup_de_grace":i.vfxId;if(this.emit({kind:i.kind,sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:t.uid,targetName:t.name,targetTeam:t.team,amount:u,isCrit:r,isAoe:i.isAoe,label:i.label,vfxId:f}),e.lifesteal>0&&h>0&&e.alive){const m=Math.max(1,Math.round(h*e.lifesteal));e.hp=Math.min(e.maxHp,e.hp+m),e.healingDone+=m}if(this.gainEnergy(t,this.rules.combat.energyOnHitTaken),t.hp>0&&t.borrowedTimeAvailable&&t.hp/t.maxHp<=.35){t.borrowedTimeAvailable=!1;const m=Math.round(t.maxHp*.32);t.hp=Math.min(t.maxHp,t.hp+m),t.healingDone+=m,this.applyBuffOrDebuff(t,"borrowed_time",{stat:"dmgReducePct",amount:.3,durationSec:4},!0),this.emit({kind:"proc",sourceUid:t.uid,sourceName:t.name,sourceTeam:t.team,targetUid:t.uid,targetName:t.name,targetTeam:t.team,amount:m,label:"Borrowed Time",vfxId:"borrowed_time"})}if(i.allowCounter&&t.hp>0){if(t.reflectPct>0&&e.alive){const v=Math.max(1,Math.round(u*t.reflectPct));e.hp=Math.max(1,e.hp-v),t.damageDealt+=v}if(t.unlockedSkills.find(v=>v.trigger==="counter_helix")&&(t.helixHitCounter+=1,t.helixHitCounter>=4)){t.helixHitCounter=0;const v=this.aliveUnits(e.team).filter(p=>p.isFrontline),g=v.length>0?v:[e];this.emit({kind:"proc",sourceUid:t.uid,sourceName:t.name,sourceTeam:t.team,targetUids:g.map(p=>p.uid),isAoe:!0,label:"Counter Helix",vfxId:"counter_helix",durationSec:.6});for(const p of g)this.dealDamage(t,p,this.getEffectiveAtk(t)*1.15,{ignoreDefPct:1,canEvade:!1,canCrit:!1,allowCounter:!1,kind:"proc",label:"Counter Helix",isAoe:!0,vfxId:"counter_helix"})}}return t.hp<=0&&(this.tryShallowGrave(t)||this.handleUnitDeath(t,e)),u}performBasicAttack(e){const t=this.selectBasicTarget(e);if(!t)return;e.basicAttackCount+=1;const n=this.getEffectiveAtk(e),r=e.unlockedSkills.some(l=>l.trigger==="mortal_strike")&&e.basicAttackCount%3===0,a=e.unlockedSkills.some(l=>l.trigger==="marksmanship")&&this.rng.next()<.35;if(this.dealDamage(e,t,n,{ignoreDefPct:a?1:0,canEvade:!0,canCrit:!0,forceCrit:r,allowCounter:!0,kind:"attack",label:r?"Mortal Strike":"Attack"}),t.alive&&(e.unlockedSkills.some(d=>d.trigger==="headshot")&&this.rng.next()<.28&&(t.stunRemainingSec=Math.max(t.stunRemainingSec,.6),this.dealDamage(e,t,n*.55,{canEvade:!1,canCrit:!1,allowCounter:!1,kind:"proc",label:"Headshot",vfxId:"assassinate"})),e.unlockedSkills.some(d=>d.trigger==="time_lock")&&t.alive&&this.rng.next()<.24&&(t.stunRemainingSec=Math.max(t.stunRemainingSec,.8),this.dealDamage(e,t,n*.75,{canEvade:!1,canCrit:!0,allowCounter:!1,kind:"proc",label:"Time Lock",vfxId:"time_lock"}))),e.unlockedSkills.some(l=>l.id==="jug_blade_fury")&&e.basicAttackCount%3===0){const l=this.aliveUnits(e.team==="player"?"enemy":"player").filter(d=>d.isFrontline),c=l.length>0?l:[t];this.emit({kind:"proc",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUids:c.map(d=>d.uid),isAoe:!0,label:"Blade Fury",vfxId:"blade_fury",durationSec:.7});for(const d of c)d.alive&&this.dealDamage(e,d,n*.65,{canEvade:!1,canCrit:!1,allowCounter:!1,kind:"proc",label:"Blade Fury",isAoe:!0,vfxId:"blade_fury"})}if(e.unlockedSkills.some(l=>l.trigger==="moon_glaives")){const l=this.aliveUnits(e.team==="player"?"enemy":"player").filter(c=>c.uid!==t.uid);if(l.length>0){const c=this.rng.pick(l);this.dealDamage(e,c,n*.55,{canEvade:!1,canCrit:!1,allowCounter:!1,kind:"proc",label:"Moon Glaives",vfxId:"moon_glaives"})}}this.gainEnergy(e,this.rules.combat.energyPerAttack)}executeSkillEffect(e,t,n){const i=this.resolveSkillTargets(e,t);if(i.length===0)return;const r=this.getEffectiveAtk(e),a=1+e.skillPowerBonus,o=i.length>1||t.target==="all_enemies"||t.target==="frontline",l=t.vfxId??t.id,c=t.id==="fv_chronosphere"||t.id==="fv_claszureme_frenzy",d=t.id==="jug_omnislash"||t.id==="jug_swiftslash",u=t.id==="pa_phantom_strike"||t.id==="pa_methodical_kill",h=t.id==="axe_culling_blade",f=t.id==="th_ravage"||t.id==="inv_tornado";if(this.emit({kind:n?"skill":"proc",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:i[0]?.uid,targetName:i[0]?.name,targetTeam:i[0]?.team,targetUids:i.map(m=>m.uid),isAoe:o,label:t.name,vfxId:l,durationSec:t.stunSec??t.tauntSec??t.buff?.durationSec??1.1}),d){e.invulnerableSec=Math.max(e.invulnerableSec,1.2);const m=i[i.length-1];m&&(e.blinkTargetUid=m.uid)}if(u&&i[0]&&(e.blinkTargetUid=i[0].uid),c&&this.applyBuffOrDebuff(e,"chronosphere_frenzy",{stat:"spdPct",amount:.45,durationSec:3},!0),t.atkMult&&t.atkMult>0){const m=t.hits??1;for(const v of i)if(v.alive){for(let g=0;g<m;g++){let p=t.atkMult,x=t.ignoreDefPct??0;h?(x=1,v.hp/v.maxHp<=.35&&(p=2.6)):t.trigger==="execute_bonus"&&v.hp/v.maxHp<=.4&&(p*=1.45),this.dealDamage(e,v,r*p*a,{ignoreDefPct:x,canEvade:!1,canCrit:!0,allowCounter:!1,kind:n?"skill":"proc",label:t.name,isAoe:o,vfxId:l})}if(h&&!v.alive){e.energy=Nn(e.energy+60,0,e.maxEnergy),e.cullingArmorStacks+=1;for(const g of this.aliveUnits(e.team))this.applyBuffOrDebuff(g,"culling_kill_surge",{stat:"spdPct",amount:.2,durationSec:4},!0)}v.alive&&t.stunSec&&(c?v.frozenRemainingSec=Math.max(v.frozenRemainingSec,t.stunSec):v.stunRemainingSec=Math.max(v.stunRemainingSec,t.stunSec),f&&(v.knockupSec=Math.max(v.knockupSec,.65)),this.emit({kind:"stun",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:v.uid,targetName:v.name,targetTeam:v.team,amount:t.stunSec,label:c?"CHRONO FREEZE":t.name,vfxId:l})),v.alive&&t.tauntSec&&(v.tauntRemainingSec=Math.max(v.tauntRemainingSec,t.tauntSec),v.tauntTargetUid=e.uid),v.alive&&t.energyDrain&&(v.energy=Math.max(0,v.energy-t.energyDrain)),v.alive&&t.debuff&&this.applyBuffOrDebuff(v,t.id,t.debuff,!1)}}else if(t.debuff)for(const m of i)m.alive&&this.applyBuffOrDebuff(m,t.id,t.debuff,!1);if(t.id==="mars_arena_of_blood"){const m=e.team==="player"?"enemy":"player",v=this.aliveUnits(m),g=v.filter(p=>p.isFrontline);for(const p of g.length>0?g:v.slice(0,2))p.tauntRemainingSec=Math.max(p.tauntRemainingSec,2),p.tauntTargetUid=e.uid}if(t.healAtkMult)for(const m of i)this.applyHeal(e,m,r*t.healAtkMult,t.name);if(t.healMaxHpPct)for(const m of i)this.applyHeal(e,m,m.maxHp*t.healMaxHpPct,t.name);if(t.shieldMaxHpPct){const m=Math.round(e.maxHp*t.shieldMaxHpPct);for(const v of i)v.alive&&(v.shield+=m,this.emit({kind:"shield",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,targetUid:v.uid,targetName:v.name,targetTeam:v.team,amount:m,label:t.name,vfxId:l}))}if(t.buff)for(const m of i)m.alive&&this.applyBuffOrDebuff(m,t.id,t.buff,!0)}performSkillCast(e){const t=e.unlockedSkills.filter(a=>a.kind==="active_upgrade"),n=e.unlockedSkills.find(a=>a.kind==="active"),i=t[t.length-1]??n;if(e.energy=0,i&&(this.executeSkillEffect(e,i,!0),e.unlockedSkills.some(a=>a.trigger==="multicast"))){const a=this.rng.next(),o=a<.05?4:a<.2?3:a<.55?2:1;if(o>1){for(let l=1;l<o;l++)this.executeSkillEffect(e,i,!1);this.emit({kind:"proc",sourceUid:e.uid,sourceName:e.name,sourceTeam:e.team,label:`Multicast x${o}`,vfxId:"multicast",multicastCount:o})}}for(const a of e.unlockedSkills)a.kind==="cast_rider"&&this.executeSkillEffect(e,a,!1);e.unlockedSkills.some(a=>a.trigger==="fiery_soul")&&(e.fierySoulStacks=Math.min(3,e.fierySoulStacks+1)),e.unitId==="faceless_void"&&e.unlockedSkills.some(a=>a.id==="fv_time_walk")&&this.applyHeal(e,e,e.maxHp*.12,"Time Walk");const r=e.unlockedSkills.find(a=>a.energyRefund&&a.energyRefund>0);r&&r.energyRefund&&(e.energy=Nn(e.energy+r.energyRefund,0,e.maxEnergy))}triggerManualUlt(e){if(this.finished)return[];const t=this.units.find(i=>i.uid===e&&i.team==="player"&&i.alive&&i.energy>=i.maxEnergy&&i.stunRemainingSec<=0&&i.frozenRemainingSec<=0);if(!t)return[];const n=this.events.length;return this.performSkillCast(t),this.checkOutcome(),this.events.slice(n)}applyPeriodicAuras(e){for(const t of this.units)if(t.alive&&t.unlockedSkills.some(n=>n.trigger==="heartstopper")){const n=this.aliveUnits(t.team==="player"?"enemy":"player");for(const i of n){const r=Math.max(1,Math.round(i.maxHp*.018*e));i.hp=Math.max(1,i.hp-r),t.damageDealt+=r}}}checkOutcome(){const e=this.aliveUnits("player").length,t=this.aliveUnits("enemy").length;if(e===0||t===0){this.finished=!0,e>0&&t===0?this.winner="player":t>0&&e===0?this.winner="enemy":this.winner="draw";return}if(this.timeSec>=this.rules.combat.maxDurationSec){this.finished=!0;const n=this.aliveUnits("player").reduce((r,a)=>r+a.hp/a.maxHp,0)/Math.max(1,this.units.filter(r=>r.team==="player").length),i=this.aliveUnits("enemy").reduce((r,a)=>r+a.hp/a.maxHp,0)/Math.max(1,this.units.filter(r=>r.team==="enemy").length);this.winner=n>=i?"player":"enemy"}}stepTick(){if(this.finished)return[];const e=this.events.length,t=this.rules.combat.tickMs/1e3;this.tick+=1,this.timeSec+=t;for(const i of this.units)i.alive&&(i.stunRemainingSec=Math.max(0,i.stunRemainingSec-t),i.frozenRemainingSec=Math.max(0,i.frozenRemainingSec-t),i.tauntRemainingSec=Math.max(0,i.tauntRemainingSec-t),i.invulnerableSec=Math.max(0,i.invulnerableSec-t),i.knockupSec=Math.max(0,i.knockupSec-t),i.invulnerableSec===0&&(i.blinkTargetUid=null),i.tauntRemainingSec===0&&(i.tauntTargetUid=null),i.buffs=i.buffs.map(r=>({...r,remainingSec:r.remainingSec-t})).filter(r=>r.remainingSec>0),i.debuffs=i.debuffs.map(r=>({...r,remainingSec:r.remainingSec-t})).filter(r=>r.remainingSec>0));this.applyPeriodicAuras(t);const n=[...this.units].filter(i=>i.alive).sort((i,r)=>this.getEffectiveSpd(r)-this.getEffectiveSpd(i)||i.slot-r.slot);for(const i of n)if(!(!i.alive||i.frozenRemainingSec>0||i.stunRemainingSec>0)){if(i.energy>=i.maxEnergy&&(i.team==="enemy"||this.autoCastPlayer)){if(this.performSkillCast(i),this.checkOutcome(),this.finished)break;continue}if(i.attackCooldownSec-=t,i.attackCooldownSec<=0&&(this.performBasicAttack(i),i.attackCooldownSec=this.calcAttackInterval(this.getEffectiveSpd(i)),this.checkOutcome(),this.finished))break}return this.checkOutcome(),this.events.slice(e)}runToCompletion(){const e=Math.ceil(this.rules.combat.maxDurationSec*1e3/this.rules.combat.tickMs)+5;for(;!this.finished&&this.tick<e;)this.stepTick();return this.getResult()}getResult(){const e=this.units.filter(n=>n.team==="player"),t=this.units.filter(n=>n.team==="enemy");return{winner:this.winner,durationSec:Number(this.timeSec.toFixed(1)),ticks:this.tick,playerAliveCount:e.filter(n=>n.alive).length,enemyAliveCount:t.filter(n=>n.alive).length,playerDamageTotal:e.reduce((n,i)=>n+i.damageDealt,0),enemyDamageTotal:t.reduce((n,i)=>n+i.damageDealt,0),units:this.units,events:this.events}}}class Nh{active=[];reset(){this.active=[]}trigger(e,t,n,i,r,a,o){this.active.push({vfxId:e,src:{...t},targets:n.map(l=>({...l})),elapsed:0,duration:Math.max(.45,i),team:r,label:a,multicastCount:o})}update(e){for(const t of this.active)t.elapsed+=e;this.active=this.active.filter(t=>t.elapsed<t.duration)}renderUnderLayer(e,t,n){for(const i of this.active){const r=Math.min(1,i.elapsed/i.duration),a=r>.8?(1-r)/.2:Math.min(1,r*5);if(i.vfxId==="chronosphere"){const o=i.team==="player"?t*.69:t*.31,l=n*.54,c=Math.min(t,n)*.34;e.save();const d=e.createRadialGradient(o,l,8,o,l,c);d.addColorStop(0,`rgba(124, 58, 237, ${(.28*a).toFixed(3)})`),d.addColorStop(.75,`rgba(91, 33, 182, ${(.36*a).toFixed(3)})`),d.addColorStop(1,`rgba(192, 132, 252, ${(.55*a).toFixed(3)})`),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill(),e.restore()}else if(i.vfxId==="arena_of_blood"){const o=i.team==="player"?t*.67:t*.33,l=n*.55,c=t*.24,d=n*.26;e.save(),e.globalAlpha=.72*a,e.strokeStyle="#F59E0B",e.lineWidth=4,e.beginPath(),e.ellipse(o,l,c,d,0,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(185, 28, 28, 0.22)",e.fill(),e.restore()}else if(i.vfxId==="black_hole"||i.vfxId==="reverse_polarity"||i.vfxId==="midnight_pulse"){const o=i.targets[0]?.x??(i.team==="player"?t*.68:t*.32),l=i.targets.reduce((u,h)=>u+h.y,0)/Math.max(1,i.targets.length),c=Math.min(t,n)*.28;e.save();const d=e.createRadialGradient(o,l,4,o,l,c);d.addColorStop(0,`rgba(2, 6, 23, ${(.9*a).toFixed(3)})`),d.addColorStop(.55,`rgba(109, 40, 217, ${(.48*a).toFixed(3)})`),d.addColorStop(1,"rgba(109, 40, 217, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill(),e.restore()}else if(i.vfxId==="healing_ward"||i.vfxId==="guardian_angel"){e.save(),e.globalAlpha=.4*a;for(const o of i.targets)e.beginPath(),e.ellipse(o.x,o.y+18,28,10,0,0,Math.PI*2),e.fillStyle=i.vfxId==="healing_ward"?"#10B981":"#FBBF24",e.fill();e.restore()}else if(i.vfxId==="macropyre"||i.vfxId==="ice_path"){const o=i.targets[0]?.y??i.src.y;e.save(),e.globalAlpha=.55*a;const l=e.createLinearGradient(i.src.x,o,t-i.src.x,o);l.addColorStop(0,i.vfxId==="macropyre"?"#F97316":"#38BDF8"),l.addColorStop(1,i.vfxId==="macropyre"?"#DC2626":"#E0F2FE"),e.fillStyle=l,e.fillRect(Math.min(i.src.x,t*.5),o-22,Math.abs(t*.85-i.src.x),44),e.restore()}}}renderOverLayer(e,t,n){for(const i of this.active){const r=Math.min(1,i.elapsed/i.duration),a=r>.78?(1-r)/.22:Math.min(1,r*6),o=i.targets[0]??{x:i.team==="player"?t*.68:t*.32,y:i.src.y};switch(e.save(),e.globalAlpha=Math.max(0,Math.min(1,a)),i.vfxId){case"chronosphere":{const l=i.team==="player"?t*.69:t*.31,c=n*.54,d=Math.min(t,n)*.34;e.strokeStyle="#E9D5FF",e.lineWidth=2.6,e.beginPath(),e.arc(l,c,d,0,Math.PI*2),e.stroke();for(let f=0;f<12;f++){const m=f/12*Math.PI*2;e.beginPath(),e.moveTo(l+Math.cos(m)*(d-8),c+Math.sin(m)*(d-8)),e.lineTo(l+Math.cos(m)*d,c+Math.sin(m)*d),e.strokeStyle="#FDE68A",e.lineWidth=f%3===0?3:1.5,e.stroke()}const u=i.elapsed*.8-Math.PI/2,h=i.elapsed*3.4-Math.PI/2;e.strokeStyle="#FDE047",e.lineWidth=3,e.beginPath(),e.moveTo(l,c),e.lineTo(l+Math.cos(u)*(d*.48),c+Math.sin(u)*(d*.48)),e.stroke(),e.lineWidth=1.8,e.beginPath(),e.moveTo(l,c),e.lineTo(l+Math.cos(h)*(d*.78),c+Math.sin(h)*(d*.78)),e.stroke();break}case"berserkers_call":{for(let l=0;l<2;l++){const c=18+(r+l*.35)%1*76;e.beginPath(),e.arc(i.src.x,i.src.y,c,0,Math.PI*2),e.strokeStyle=l===0?"#EF4444":"#FDE047",e.lineWidth=3.5,e.stroke()}e.strokeStyle="#FB7185",e.lineWidth=2.2,e.setLineDash([6,4]);for(const l of i.targets)e.beginPath(),e.moveTo(i.src.x,i.src.y),e.lineTo(l.x,l.y),e.stroke();e.setLineDash([]);break}case"counter_helix":case"blade_fury":{const l=i.vfxId==="blade_fury",c=i.elapsed*(l?20:18),d=l?46:44;for(let u=0;u<2;u++)e.beginPath(),e.arc(i.src.x,i.src.y,d-u*8,c+u*Math.PI,c+u*Math.PI+Math.PI*1.15),e.strokeStyle=l?"#FBBF24":"#EF4444",e.lineWidth=6-u*2,e.lineCap="round",e.stroke();break}case"culling_blade":{const l=o.y-(1-Math.min(1,r*3))*110;e.strokeStyle="#DC2626",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(o.x-18,l-54),e.lineTo(o.x+12,o.y+8),e.stroke(),e.strokeStyle="#FEF08A",e.lineWidth=3,e.stroke(),e.beginPath(),e.arc(o.x,o.y,12+r*38,0,Math.PI*2),e.strokeStyle="#EF4444",e.lineWidth=3,e.stroke();break}case"omnislash":{const l=[i.src,...i.targets];e.strokeStyle="#FEF08A",e.lineWidth=3.5,e.beginPath(),l.forEach((c,d)=>{d===0?e.moveTo(c.x,c.y):e.lineTo(c.x,c.y)}),e.stroke();for(const c of i.targets)e.strokeStyle="#F59E0B",e.lineWidth=3,e.beginPath(),e.moveTo(c.x-24,c.y-22),e.lineTo(c.x+24,c.y+22),e.moveTo(c.x+24,c.y-22),e.lineTo(c.x-24,c.y+22),e.stroke();break}case"laguna_blade":{const l=(i.src.x+o.x)/2,c=(i.src.y+o.y)/2-22,d=(l+o.x)/2+Math.sin(i.elapsed*45)*14,u=(c+o.y)/2+Math.cos(i.elapsed*45)*12;e.strokeStyle="#F97316",e.lineWidth=7,e.lineCap="round",e.beginPath(),e.moveTo(i.src.x,i.src.y-10),e.lineTo(l,c),e.lineTo(d,u),e.lineTo(o.x,o.y),e.stroke(),e.strokeStyle="#FFFBEB",e.lineWidth=2.6,e.stroke();break}case"crystal_nova":case"freezing_field":case"frostbite":case"ice_path":{for(const l of i.targets){e.strokeStyle="#BAE6FD",e.lineWidth=2.6;const c=18+r*26;for(let d=0;d<6;d++){const u=d/6*Math.PI*2+r*1.4;e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(l.x+Math.cos(u)*c,l.y+Math.sin(u)*c),e.stroke()}}break}case"ravage":{for(const l of i.targets){const c=Math.sin(Math.min(1,r*1.4)*Math.PI)*56;e.fillStyle="#0D9488",e.strokeStyle="#5EEAD4",e.lineWidth=2,e.beginPath(),e.moveTo(l.x-10,l.y+18),e.quadraticCurveTo(l.x-14,l.y-c,l.x+2,l.y-c-6),e.quadraticCurveTo(l.x+12,l.y-c*.5,l.x+10,l.y+18),e.closePath(),e.fill(),e.stroke()}break}case"black_hole":case"reverse_polarity":{const l=o.x,c=i.targets.reduce((d,u)=>d+u.y,0)/Math.max(1,i.targets.length);for(let d=0;d<6;d++){const u=i.elapsed*6+d*Math.PI/3;e.beginPath(),e.arc(l,c,18+d*7,u,u+1.4),e.strokeStyle=d%2===0?"#DDD6FE":"#F59E0B",e.lineWidth=2.4,e.stroke()}break}case"assassinate":{e.strokeStyle="#EF4444",e.lineWidth=2,e.setLineDash([5,4]),e.beginPath(),e.moveTo(i.src.x,i.src.y-8),e.lineTo(o.x,o.y),e.stroke(),e.setLineDash([]);const l=22-r*8;e.beginPath(),e.arc(o.x,o.y,Math.max(10,l),0,Math.PI*2),e.stroke();break}case"phantom_strike":case"coup_de_grace":{e.strokeStyle="#14B8A6",e.lineWidth=2.5,e.beginPath(),e.moveTo(i.src.x,i.src.y),e.lineTo(o.x,o.y),e.stroke(),e.strokeStyle="#F43F5E",e.lineWidth=4.5,e.beginPath(),e.moveTo(o.x-26,o.y-26),e.lineTo(o.x+26,o.y+26),e.moveTo(o.x+26,o.y-26),e.lineTo(o.x-26,o.y+26),e.stroke();break}case"chaos_meteor":case"sun_strike":case"emp":case"tornado":{for(const l of i.targets)if(i.vfxId==="sun_strike")e.fillStyle="rgba(253, 224, 71, 0.55)",e.fillRect(l.x-12,0,24,l.y+12);else if(i.vfxId==="chaos_meteor"){const c=l.x-50*(1-r),d=l.y-90*(1-r);e.beginPath(),e.arc(c,d,16,0,Math.PI*2),e.fillStyle="#F97316",e.fill()}else e.beginPath(),e.arc(l.x,l.y,12+r*30,0,Math.PI*2),e.strokeStyle=i.vfxId==="emp"?"#E879F9":"#BAE6FD",e.lineWidth=2.5,e.stroke();break}case"reapers_scythe":{const l=Math.min(1,r*2.4),c=o.y-68*(1-l);e.strokeStyle="#34D399",e.lineWidth=5,e.beginPath(),e.moveTo(o.x+26,c-42),e.lineTo(o.x+10,c+24),e.stroke(),e.beginPath(),e.moveTo(o.x+26,c-42),e.quadraticCurveTo(o.x-26,c-54,o.x-32,c-10),e.stroke();break}case"reincarnation":{const l=16+r*68;e.beginPath(),e.arc(i.src.x,i.src.y,l,0,Math.PI*2),e.strokeStyle="#34D399",e.lineWidth=4,e.stroke();break}case"multicast":{e.font="800 18px Cinzel, serif",e.textAlign="center",e.fillStyle="#FDE047",e.strokeStyle="#7C2D12",e.lineWidth=3;const l=`MULTICAST x${i.multicastCount??2}!`;e.strokeText(l,i.src.x,i.src.y-46-r*18),e.fillText(l,i.src.x,i.src.y-46-r*18);break}case"arena_of_blood":{const l=i.team==="player"?t*.67:t*.33,c=n*.55,d=t*.24,u=n*.26;for(let h=0;h<8;h++){const f=h/8*Math.PI*2+i.elapsed*.5,m=l+Math.cos(f)*d,v=c+Math.sin(f)*u;e.beginPath(),e.moveTo(m,v+8),e.lineTo(m,v-18),e.strokeStyle="#F59E0B",e.lineWidth=3,e.stroke()}break}case"spear_of_mars":case"laser_beam":case"heat_seeking_missile":{for(const l of i.targets)e.strokeStyle=i.vfxId==="laser_beam"?"#38BDF8":i.vfxId==="spear_of_mars"?"#FBBF24":"#FB7185",e.lineWidth=i.vfxId==="laser_beam"?5:3.5,e.beginPath(),e.moveTo(i.src.x,i.src.y-6),e.lineTo(l.x,l.y),e.stroke();break}case"shallow_grave":case"borrowed_time":case"guardian_angel":case"healing_ward":{const l=i.vfxId==="shallow_grave"?"#F472B6":i.vfxId==="borrowed_time"?"#5EEAD4":i.vfxId==="healing_ward"?"#34D399":"#FDE047";for(const c of i.targets)e.beginPath(),e.arc(c.x,c.y,26+Math.sin(r*Math.PI)*8,0,Math.PI*2),e.strokeStyle=l,e.lineWidth=3,e.stroke();break}default:{for(const l of i.targets)e.beginPath(),e.arc(l.x,l.y,12+r*28,0,Math.PI*2),e.strokeStyle=i.team==="player"?"#34D399":"#FB7185",e.lineWidth=2.6,e.stroke();break}}e.restore()}}}const kh="http://www.w3.org/2000/svg";function ts(s){if(!s)return null;const e=s.trim();return e&&(e.startsWith("https://")||e.startsWith("http://")||e.startsWith("./")||e.startsWith("/")||e.startsWith("data:image/"))?e:null}function Dh(s,e=0){const t=Math.max(1,Math.min(5,Math.floor(s)));return"★".repeat(t)+(e>0?"+":"")+"☆".repeat(5-t)}function Qa(s){const e=document.createElement("span");return e.className=`badge badge-${s.toLowerCase()}`,e.textContent=s,e}function Uh(s,e){const t=document.createElement("span");return t.className="badge badge-role",t.textContent=`${s} · ${e}`,t}function jl(s){const e=document.createElement("span");return e.className=`badge badge-attr attr-${s}`,e.textContent=s.toUpperCase(),e}function zt(s,e){const t=document.createElementNS(kh,s);for(const[n,i]of Object.entries(e))t.setAttribute(n,String(i));return t}function Fh(s){switch(s){case"creep_soldier":return{body:"M36 92 L41 50 L48 39 L52 39 L59 50 L64 92 Z M43 29 A8 8 0 1 1 57 29 A8 8 0 1 1 43 29 Z",crest:"M42 23 L50 15 L58 23 L54 27 L46 27 Z"};case"creep_mage":return{body:"M33 92 L41 44 L50 37 L59 44 L67 92 Z M44 26 L50 13 L56 26 L54 34 L46 34 Z",crest:"M46 16 L50 9 L54 16 Z"};case"siege_engine":return{body:"M24 76 L32 54 L68 54 L76 76 Z M28 79 A8 8 0 1 1 42 79 A8 8 0 1 1 28 79 Z M58 79 A8 8 0 1 1 72 79 A8 8 0 1 1 58 79 Z",crest:"M36 54 L50 32 L64 54 Z"};case"wolf_beast":return{body:"M28 90 L35 55 L46 43 L62 47 L72 90 Z M38 38 L34 22 L46 30 L56 30 L66 22 L62 39 L50 45 Z",crest:"M42 37 L50 43 L58 37"};case"centaur_warrior":case"horn_titan":return{body:"M26 92 L32 62 L68 62 L74 92 Z M39 62 L41 37 L59 37 L61 62 Z M44 28 A7 7 0 1 1 56 28 Z",crest:"M32 23 Q40 12 45 25 M68 23 Q60 12 55 25"};case"stone_golem":case"leviathan_warden":return{body:"M24 92 L29 44 L40 33 L60 33 L71 44 L76 92 Z M41 24 L59 24 L57 35 L43 35 Z",crest:"M31 44 L39 38 L44 48 M69 44 L61 38 L56 48"};case"two_headed_mage":return{body:"M28 92 L34 45 L66 45 L72 92 Z M34 32 A7 7 0 1 1 48 32 Z M52 32 A7 7 0 1 1 66 32 Z",crest:"M39 20 L42 13 L45 20 M55 20 L58 13 L61 20"};case"twin_dragon":return{body:"M20 72 L36 44 L64 44 L80 72 L64 90 L36 90 Z M33 34 L39 18 L47 32 M67 34 L61 18 L53 32",crest:"M20 56 L34 46 M80 56 L66 46"};case"frost_sorceress":case"flame_sorceress":case"frost_archer":return{body:"M34 92 L41 44 L50 38 L59 44 L66 92 Z M43 27 A7 7 0 1 1 57 27 A7 7 0 1 1 43 27 Z",crest:"M40 22 L50 11 L60 22 L54 26 L46 26 Z"};case"samurai_blademaster":case"spartan_warlord":case"holy_paladin":case"death_knight":case"skeleton_king":return{body:"M31 92 L36 44 L50 37 L64 44 L69 92 Z M42 26 A8 8 0 1 1 58 26 A8 8 0 1 1 42 26 Z",crest:"M38 19 L44 12 L50 18 L56 12 L62 19 L58 24 L42 24 Z"};case"void_entity":case"chronos_stalker":case"arcane_invoker":return{body:"M32 92 L39 42 L50 35 L61 42 L68 92 Z M42 25 L50 14 L58 25 L54 34 L46 34 Z",crest:"M29 36 Q50 18 71 36"};case"clockwork_artificer":case"marksman_dwarf":return{body:"M31 92 L35 50 L65 50 L69 92 Z M40 34 A10 10 0 1 1 60 34 A10 10 0 1 1 40 34 Z",crest:"M38 30 L62 30 M44 26 L48 26 M52 26 L56 26"};default:return{body:"M34 92 L39 45 L61 45 L66 92 Z M43 27 A7 7 0 1 1 57 27 A7 7 0 1 1 43 27 Z",crest:"M40 21 L50 13 L60 21 Z"}}}function Oh(s){switch(s){case"great_axe":return"M72 22 L72 86 M63 22 Q86 24 84 42 Q74 40 65 36 Z";case"greatsword":case"runeblade":case"katana":return"M74 14 L78 68 L70 68 Z M66 68 L82 68 M74 68 L74 84";case"scythe":return"M74 18 L74 86 M74 18 Q50 14 44 34 Q60 26 74 28 Z";case"warhammer":case"time_mace":case"rock_fists":return"M74 26 L74 86 M62 20 L86 20 L86 34 L62 34 Z";case"ice_bow":return"M74 18 Q88 50 74 82 M74 18 L74 82 M62 50 L86 50";case"long_rifle":return"M54 54 L88 42 L90 46 L56 58 Z";case"twin_daggers":return"M22 34 L34 62 M78 34 L66 62";case"moon_glaive":return"M74 26 A16 16 0 1 1 58 48 A10 10 0 1 0 74 26 Z";case"tri_orbs":return"M24 28 A5 5 0 1 1 24 27.9 Z M50 12 A5 5 0 1 1 50 11.9 Z M76 28 A5 5 0 1 1 76 27.9 Z";case"spear_shield":case"halberd":case"shockwave_halberd":return"M76 14 L76 86 M71 18 L76 8 L81 18 Z M22 46 L36 46 L34 68 L22 64 Z";case"frost_staff":case"voodoo_totem":case"shadow_wand":case"club_staff":case"arcane_orb":case"gravity_orb":return"M75 26 L75 86 M69 22 A6 6 0 1 1 81 22 A6 6 0 1 1 69 22 Z";case"laser_pack":return"M24 44 L36 44 L36 70 L24 70 Z M66 44 L78 44 L78 70 L66 70 Z M78 52 L90 44";case"catapult":return"M22 46 L48 34 L62 42";default:return"M72 30 L76 72 M66 68 L80 68"}}function Hr(s){const e=zt("svg",{viewBox:"0 0 100 100",role:"img","aria-label":`${s.name} stylized portrait`}),t=zt("defs",{}),n=`bg_${s.id}`,i=zt("radialGradient",{id:n,cx:"50%",cy:"38%",r:"65%"});i.appendChild(zt("stop",{offset:"0%","stop-color":s.visual.glow,"stop-opacity":"0.35"})),i.appendChild(zt("stop",{offset:"55%","stop-color":s.visual.primary,"stop-opacity":"0.22"})),i.appendChild(zt("stop",{offset:"100%","stop-color":"#090E1A","stop-opacity":"1"})),t.appendChild(i),e.appendChild(t),e.appendChild(zt("rect",{x:0,y:0,width:100,height:100,fill:`url(#${n})`})),e.appendChild(zt("circle",{cx:50,cy:50,r:39,fill:"none",stroke:s.visual.glow,"stroke-width":1.2,"stroke-opacity":.36,"stroke-dasharray":s.rarity==="UR"?"4 2":"8 4"})),e.appendChild(zt("polygon",{points:"50,12 86,50 50,88 14,50",fill:"none",stroke:s.visual.secondary,"stroke-width":1.1,"stroke-opacity":.45}));const r=Fh(s.visual.silhouette);e.appendChild(zt("path",{d:r.body,fill:s.visual.primary,stroke:s.visual.glow,"stroke-width":1.4,"stroke-linejoin":"round"})),e.appendChild(zt("path",{d:r.crest,fill:s.visual.secondary,stroke:s.visual.glow,"stroke-width":1.2,"stroke-linejoin":"round"})),e.appendChild(zt("circle",{cx:46,cy:27,r:1.8,fill:"#F8FAFC"})),e.appendChild(zt("circle",{cx:54,cy:27,r:1.8,fill:"#F8FAFC"})),e.appendChild(zt("path",{d:Oh(s.visual.weapon),fill:s.visual.glow,"fill-opacity":.25,stroke:s.visual.glow,"stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round"}));const a=s.rarity==="UR"?"#F43F5E":s.rarity==="SSR"?"#F59E0B":s.rarity==="SR"?"#6366F1":"#10B981";return e.appendChild(zt("rect",{x:1.5,y:1.5,width:97,height:97,rx:6,fill:"none",stroke:a,"stroke-width":s.rarity==="UR"?2.4:1.5,"stroke-opacity":.85})),e}function un(s,e,t=""){const n=document.createElement("div");n.className=`portrait-box ${t}`.trim();const i=ts(e?.portraitUrl)??ts(s.visual.portraitUrl)??`./assets/portraits/${s.id}.webp`;if(i){const r=document.createElement("img");r.src=i,r.alt=s.name,r.loading="lazy",r.addEventListener("error",()=>{n.replaceChildren(Hr(s))}),n.appendChild(r)}else n.appendChild(Hr(s));return n}function Bh(s,e){const t=document.createElement("div");t.className=`hero-full-art rarity-${s.rarity}`;const n=document.createElement("div");n.className="hero-art-pedestal",t.appendChild(n);const i=ts(e?.spriteUrl)??ts(s.visual.spriteUrl)??`./assets/heroes/${s.id}.webp`;if(i){const r=document.createElement("img");r.src=i,r.alt=`${s.name} full illustration`,r.addEventListener("error",()=>{t.replaceChildren(n,Hr(s))}),t.appendChild(r)}else t.appendChild(Hr(s));return t}const Gh=new Set(["chronosphere","ravage","black_hole","reverse_polarity","culling_blade","laguna_blade","reincarnation","chaos_meteor","sun_strike","reapers_scythe"]);class ec{canvas;ctx;unitMap;customAssets;spriteCache=new Map;backdropImg;motions=new Map;projectiles=[];floatingNums=[];vfx=new Nh;resizeObserver;width=440;height=340;elapsedTotal=0;shakeTimer=0;constructor(e,t,n){this.canvas=e;const i=e.getContext("2d");if(!i)throw new Error("Could not initialize 2D arena context");this.ctx=i,this.unitMap=new Map(t.map(r=>[r.id,r])),this.customAssets=n,this.backdropImg=new Image,this.backdropImg.src="./assets/art/arena_backdrop.webp",this.resizeObserver=new ResizeObserver(()=>this.syncSize()),this.resizeObserver.observe(e),this.syncSize()}destroy(){this.resizeObserver.disconnect()}syncSize(){const e=this.canvas.getBoundingClientRect();if(e.width<=0||e.height<=0)return;const t=Math.min(window.devicePixelRatio||1,2);this.width=e.width,this.height=e.height,this.canvas.width=Math.round(e.width*t),this.canvas.height=Math.round(e.height*t),this.ctx.setTransform(t,0,0,t,0,0)}getSlotCoord(e,t,n){const i=this.width,r=this.height,a=e==="player";if(n){const u=a?i*.37:i*.63,h=t===0?r*.44:r*.72;return{x:u,y:h,scale:1}}const o=Math.max(0,t-2),l=a?i*.17:i*.83,d=[r*.36,r*.58,r*.8][o]??r*.58;return{x:l,y:d,scale:.88}}getHeroSprite(e){const t=ts(this.customAssets[e.id]?.spriteUrl)??ts(e.visual.spriteUrl)??`./assets/heroes/${e.id}.webp`;if(this.spriteCache.has(t))return this.spriteCache.get(t)??null;const n=new Image;return n.src=t,this.spriteCache.set(t,n),n.addEventListener("error",()=>{this.spriteCache.set(t,null)}),n}ensureMotion(e){const t=this.getSlotCoord(e.team,e.slot,e.isFrontline);let n=this.motions.get(e.uid);return n?(n.x=t.x,n.y=t.y):(n={x:t.x,y:t.y,offsetX:0,offsetY:0,flashAlpha:0,spinTimer:0,castLabel:null,castLabelTimer:0},this.motions.set(e.uid,n)),n}resetFx(){this.motions.clear(),this.projectiles=[],this.floatingNums=[],this.vfx.reset(),this.shakeTimer=0}ingestEvents(e,t){const n=new Map(t.units.map(i=>[i.uid,i]));for(const i of e){const r=n.get(i.sourceUid);if(!r)continue;const a=this.getSlotCoord(r.team,r.slot,r.isFrontline),o=this.ensureMotion(r);if(i.vfxId&&(i.kind==="skill"||i.kind==="revive"||i.vfxId==="counter_helix"||i.vfxId==="blade_fury"||i.vfxId==="multicast"||i.vfxId==="shallow_grave"||i.vfxId==="borrowed_time")){const c=(i.targetUids&&i.targetUids.length>0?i.targetUids:i.targetUid?[i.targetUid]:[]).map(d=>n.get(d)).filter(d=>!!d).map(d=>{const u=this.getSlotCoord(d.team,d.slot,d.isFrontline);return{x:u.x,y:u.y}});this.vfx.trigger(i.vfxId,{x:a.x,y:a.y},c.length>0?c:[{x:a.x,y:a.y}],i.durationSec??.9,r.team,i.label,i.multicastCount),Gh.has(i.vfxId)&&(this.shakeTimer=.22),(i.vfxId==="counter_helix"||i.vfxId==="blade_fury")&&(o.spinTimer=.55)}if((i.kind==="skill"||i.vfxId==="multicast")&&i.label&&(o.castLabel=i.label,o.castLabelTimer=1.25),i.kind==="attack"||i.kind==="skill"||i.kind==="proc"){const c=i.targetUid?n.get(i.targetUid):void 0;if(r.range==="melee"&&c&&c.team!==r.team){const d=this.getSlotCoord(c.team,c.slot,c.isFrontline);o.offsetX=(d.x-a.x)*.34,o.offsetY=(d.y-a.y)*.24}else o.offsetX=r.team==="player"?14:-14}const l=i.targetUid?n.get(i.targetUid):void 0;if(l){const c=this.getSlotCoord(l.team,l.slot,l.isFrontline),d=this.ensureMotion(l);if(i.kind==="attack"&&r.range==="ranged"){const u=this.unitMap.get(r.unitId);this.projectiles.push({x1:a.x,y1:a.y-10,x2:c.x,y2:c.y-10,progress:0,color:u?.visual.glow??"#38BDF8",radius:4.5})}if((i.kind==="attack"||i.kind==="skill")&&(d.flashAlpha=.72),i.amount&&i.amount>0){const u=i.kind==="heal",h=i.kind==="shield",f=i.kind==="stun",m=i.kind==="revive",v=f?i.label==="CHRONO FREEZE"?`CHRONO ${i.amount.toFixed(1)}s`:`STUN ${i.amount.toFixed(1)}s`:u?`+${i.amount}`:h?`SHD +${i.amount}`:m?`REVIVE +${i.amount}`:`-${i.amount}${i.isCrit?"!":""}`,g=u?"#34D399":h?"#38BDF8":f?i.label==="CHRONO FREEZE"?"#E9D5FF":"#FDE047":m?"#6EE7B7":i.isCrit?"#FBBF24":"#F8FAFC";this.floatingNums.push({x:c.x+(Math.random()-.5)*18,y:c.y-34,text:v,color:g,isCrit:!!i.isCrit,life:0,maxLife:.85})}else i.kind==="miss"&&this.floatingNums.push({x:c.x,y:c.y-34,text:i.label==="Invulnerable"?"INVULN":"DODGE",color:i.label==="Invulnerable"?"#FDE047":"#CBD5E1",isCrit:!1,life:0,maxLife:.7})}}}drawBackdrop(e,t,n){if(this.backdropImg.complete&&this.backdropImg.naturalWidth>0){const i=this.backdropImg.naturalWidth,r=this.backdropImg.naturalHeight,a=Math.max(t/i,n/r),o=i*a,l=r*a;e.drawImage(this.backdropImg,(t-o)/2,(n-l)/2,o,l);const c=e.createLinearGradient(0,0,0,n);c.addColorStop(0,"rgba(6, 10, 20, 0.35)"),c.addColorStop(.5,"rgba(6, 10, 20, 0.12)"),c.addColorStop(1,"rgba(6, 10, 20, 0.48)"),e.fillStyle=c,e.fillRect(0,0,t,n)}else{const i=e.createLinearGradient(0,0,t,n);i.addColorStop(0,"#091820"),i.addColorStop(.5,"#0B1324"),i.addColorStop(1,"#220E18"),e.fillStyle=i,e.fillRect(0,0,t,n)}}drawSingleHero(e,t,n,i,r,a,o,l,c=!0){const u=Math.max(48,Math.min(86,Math.min(this.width*.19,this.height*.25)))*a,h=o?o.alive:!0,f=o&&o.knockupSec>0?Math.sin(o.knockupSec*Math.PI)*28:0,m=h?Math.sin(this.elapsedTotal*3+i*.05)*.025:0,v=l&&l.spinTimer>0?l.spinTimer*18:0,g=r-f;e.save(),h||(e.globalAlpha=.28),e.beginPath(),e.ellipse(i,r+u*.42,u*.34,u*.1,0,0,Math.PI*2),e.fillStyle=n==="player"?"rgba(16, 185, 129, 0.25)":"rgba(244, 63, 94, 0.25)",e.fill(),e.strokeStyle=n==="player"?"#10B981":"#F43F5E",e.lineWidth=1.4,e.stroke(),o&&o.alive&&o.energy>=o.maxEnergy*.95&&(e.beginPath(),e.ellipse(i,r+u*.42,u*.4,u*.13,0,0,Math.PI*2),e.strokeStyle="#FDE047",e.lineWidth=2.2,e.stroke()),e.save(),e.translate(i,g),v>0&&e.rotate(v);const p=n==="player"?1:-1;e.scale(p*(1-m*.6),1+m);const x=this.getHeroSprite(t);if(x&&x.complete&&x.naturalWidth>0?e.drawImage(x,-u/2,-u/2,u,u):(e.beginPath(),e.arc(0,0,u*.32,0,Math.PI*2),e.fillStyle=t.visual.primary,e.fill(),e.strokeStyle=t.visual.glow,e.lineWidth=2,e.stroke()),e.restore(),t.id==="invoker"&&h){const T=["#38BDF8","#A855F7","#F97316"];for(let y=0;y<3;y++){const E=this.elapsedTotal*3+y*Math.PI*2/3,A=i+Math.cos(E)*(u*.38),_=g-u*.18+Math.sin(E)*9;e.beginPath(),e.arc(A,_,4.5,0,Math.PI*2),e.fillStyle=T[y],e.fill()}}if(o&&o.alive&&o.frozenRemainingSec>0&&(e.beginPath(),e.arc(i,g,u*.42,0,Math.PI*2),e.fillStyle="rgba(139, 92, 246, 0.32)",e.fill(),e.strokeStyle="#E9D5FF",e.lineWidth=1.8,e.stroke()),l&&l.flashAlpha>.05&&(e.beginPath(),e.arc(i,g,u*.35,0,Math.PI*2),e.fillStyle=`rgba(255, 255, 255, ${(l.flashAlpha*.55).toFixed(2)})`,e.fill()),o&&o.alive&&o.shield>0&&(e.beginPath(),e.arc(i,g,u*.44,0,Math.PI*2),e.strokeStyle="#38BDF8",e.lineWidth=2,e.stroke()),c&&o&&o.alive){const y=i-23,E=g-u*.5-10;e.fillStyle="#070B14",e.fillRect(y-1,E-1,48,10),e.fillStyle=n==="player"?"#10B981":"#EF4444",e.fillRect(y,E,Math.round(46*Math.max(0,Math.min(1,o.hp/o.maxHp))),4.5),o.shield>0&&(e.fillStyle="#38BDF8",e.fillRect(y,E,Math.round(46*Math.min(1,o.shield/o.maxHp)),2)),e.fillStyle="#F59E0B",e.fillRect(y,E+5.5,Math.round(46*Math.max(0,Math.min(1,o.energy/o.maxEnergy))),2.5);const A=o.frozenRemainingSec>0?"CHRONO":o.invulnerableSec>0?"OMNI":o.stunRemainingSec>0?"STUN":o.tauntRemainingSec>0?"TAUNT":null;if(A&&(e.font="800 9px Inter, sans-serif",e.textAlign="center",e.fillStyle=A==="CHRONO"?"#E9D5FF":A==="TAUNT"?"#FDA4AF":"#FDE047",e.fillText(A,i,E-5)),l&&l.castLabel&&l.castLabelTimer>0){e.font="700 9.5px Inter, sans-serif";const _=e.measureText(l.castLabel).width+10;e.fillStyle="rgba(11, 17, 32, 0.92)",e.strokeStyle="#F59E0B",e.lineWidth=1,e.fillRect(i-_/2,E-22,_,14),e.strokeRect(i-_/2,E-22,_,14),e.fillStyle="#FEF08A",e.textAlign="center",e.fillText(l.castLabel,i,E-12)}}e.restore()}renderIdleDiorama(e,t,n){this.elapsedTotal+=n;const i=this.ctx,r=this.width,a=this.height;i.clearRect(0,0,r,a),this.drawBackdrop(i,r,a);const o=(c,d)=>{const u=c==="player";if(d<2)return{x:u?r*.37:r*.63,y:d===0?a*.37:a*.56,scale:.9};const f=Math.max(0,d-2),m=[a*.29,a*.46,a*.63];return{x:u?r*.16:r*.84,y:m[f]??a*.46,scale:.8}},l=[];for(const c of e){const d=o("player",c.slot);l.push({def:c.def,team:"player",x:d.x,y:d.y,scale:d.scale})}for(const c of t){const d=o("enemy",c.slot);l.push({def:c.def,team:"enemy",x:d.x,y:d.y,scale:d.scale})}l.sort((c,d)=>c.y-d.y);for(const c of l)this.drawSingleHero(i,c.def,c.team,c.x,c.y,c.scale,void 0,void 0,!1)}render(e,t){this.elapsedTotal+=t,this.vfx.update(t),this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-t));const n=this.ctx,i=this.width,r=this.height;if(n.clearRect(0,0,i,r),n.save(),this.shakeTimer>0){const o=this.shakeTimer/.22*4;n.translate(Math.sin(this.elapsedTotal*70)*o,Math.cos(this.elapsedTotal*65)*o*.6)}this.drawBackdrop(n,i,r),this.vfx.renderUnderLayer(n,i,r);const a=[...e.units].sort((o,l)=>{const c=this.getSlotCoord(o.team,o.slot,o.isFrontline).y,d=this.getSlotCoord(l.team,l.slot,l.isFrontline).y;return c-d});for(const o of a){const l=this.unitMap.get(o.unitId);if(!l)continue;const c=this.getSlotCoord(o.team,o.slot,o.isFrontline),d=this.ensureMotion(o);d.offsetX*=Math.max(0,1-t*9),d.offsetY*=Math.max(0,1-t*9),d.flashAlpha*=Math.max(0,1-t*10),d.spinTimer=Math.max(0,d.spinTimer-t),d.castLabelTimer>0&&(d.castLabelTimer=Math.max(0,d.castLabelTimer-t),d.castLabelTimer===0&&(d.castLabel=null));let u=c.x+d.offsetX,h=c.y+d.offsetY;if(o.blinkTargetUid){const f=e.units.find(m=>m.uid===o.blinkTargetUid);if(f){const m=this.getSlotCoord(f.team,f.slot,f.isFrontline);u=m.x+(o.team==="player"?-24:24),h=m.y}}this.drawSingleHero(n,l,o.team,u,h,c.scale,o,d,!0)}this.vfx.renderOverLayer(n,i,r),this.projectiles=this.projectiles.filter(o=>o.progress<1);for(const o of this.projectiles){o.progress=Math.min(1,o.progress+t*4.8);const l=o.x1+(o.x2-o.x1)*o.progress,c=o.y1+(o.y2-o.y1)*o.progress;n.beginPath(),n.arc(l,c,o.radius,0,Math.PI*2),n.fillStyle=o.color,n.fill()}this.floatingNums=this.floatingNums.filter(o=>o.life<o.maxLife);for(const o of this.floatingNums){o.life+=t;const l=Math.max(0,1-o.life/o.maxLife),c=o.life*34;n.save(),n.globalAlpha=l,n.font=o.isCrit?"900 15px Inter, sans-serif":"800 12.5px Inter, sans-serif",n.textAlign="center",n.strokeStyle="#04070E",n.lineWidth=3,n.strokeText(o.text,o.x,o.y-c),n.fillStyle=o.color,n.fillText(o.text,o.x,o.y-c),n.restore()}n.restore()}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nl="187",Hh=0,tc=1,zh=2,Nr=1,wd=2,As=3,li=0,$t=1,Zt=2,Zi=0,Ps=1,nc=2,ic=3,sc=4,Vh=5,Wi=100,Wh=101,Xh=102,$h=103,Kh=104,qh=200,Yh=201,Zh=202,Jh=203,Cd=204,Rd=205,Qh=206,jh=207,ef=208,tf=209,nf=210,sf=211,rf=212,af=213,of=214,ja=0,eo=1,to=2,Us=3,no=4,io=5,so=6,ro=7,Ld=0,lf=1,cf=2,Hn=0,Pd=1,Id=2,Nd=3,kd=4,Dd=5,Ud=6,Fd=7,rc="attached",df="detached",Od=300,ns=301,Fs=302,_a=303,va=304,is=1e3,yn=1001,zr=1002,Tt=1003,Bd=1004,ws=1005,Dt=1006,kr=1007,Mn=1008,Jt=1009,Gd=1010,Hd=1011,Os=1012,il=1013,wn=1014,nn=1015,Cn=1016,sl=1017,rl=1018,ss=1020,zd=35902,Vd=35899,Wd=1021,Xd=1022,hn=1023,ci=1026,oi=1027,al=1028,ol=1029,bi=1030,ll=1031,cl=1033,Dr=33776,Ur=33777,Fr=33778,Or=33779,ao=35840,oo=35841,lo=35842,co=35843,uo=36196,ho=37492,fo=37496,po=37488,mo=37489,Vr=37490,go=37491,_o=37808,vo=37809,xo=37810,So=37811,yo=37812,Mo=37813,bo=37814,Eo=37815,To=37816,Ao=37817,wo=37818,Co=37819,Ro=37820,Lo=37821,Po=36492,Io=36494,No=36495,ko=36283,Do=36284,Wr=36285,Uo=36286,dl=2200,ul=2201,uf=2202,Bs=2300,Gs=2301,xa=2302,ac=2303,$i=2400,Ki=2401,Xr=2402,hl=2500,hf=2501,ff=0,$d=1,Fo=2,pf=3200,Oo=0,mf=1,ai="",kt="srgb",Qt="srgb-linear",$r="linear",pt="srgb",Sa=7680,gf=519,_f=512,vf=513,xf=514,Kd=515,Sf=516,yf=517,qd=518,Yd=519,Zd=35044,oc="300 es",fn=2e3,Hs=2001;function Mf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function bf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ef(){const s=zs("canvas");return s.style.display="block",s}const lc={};function Kr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Jd(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Fe(...s){s=Jd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ve(...s){s=Jd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ji(...s){const e=s.join(" ");e in lc||(lc[e]=!0,Fe(...s))}function Tf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Af={[ja]:ja,[to]:so,[no]:no,[Us]:io,[eo]:eo,[so]:to,[ro]:ro,[io]:Us};class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const Is=Math.PI/180,rs=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[s&255]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function fl(s,e){return(s%e+e)%e}function wf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Cf(s,e,t){return s!==e?(t-s)/(e-s):0}function Ns(s,e,t){return(1-t)*s+t*e}function Rf(s,e,t,n){return Ns(s,e,1-Math.exp(-t*n))}function Lf(s,e=1){return e-Math.abs(fl(s,e*2)-e)}function Pf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function If(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Nf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function kf(s,e){return s+Math.random()*(e-s)}function Df(s){return s*(.5-Math.random())}function Uf(s){s!==void 0&&(cc=s);let e=cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ff(s){return s*Is}function Of(s){return s*rs}function Bf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Gf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Qd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hf(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*d,l*u,l*h,o*c);break;case"YZY":s.set(l*h,o*d,l*u,o*c);break;case"ZXZ":s.set(l*u,l*h,o*d,o*c);break;case"XZX":s.set(o*d,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*d,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pl(s,e){if(e.constructor===Float32Array)return s;const t=sa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ml(s,e){if(e.constructor===Float32Array)return s;const t=sa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const zf={DEG2RAD:Is,RAD2DEG:rs,generateUUID:Rn,clamp:st,euclideanModulo:fl,mapLinear:wf,inverseLerp:Cf,lerp:Ns,damp:Rf,pingpong:Lf,smoothstep:Pf,smootherstep:If,randInt:Nf,randFloat:kf,randFloatSpread:Df,seededRandom:Uf,degToRad:Ff,radToDeg:Of,isPowerOfTwo:Bf,ceilPowerOfTwo:Gf,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:Hf,normalize:ml,denormalize:pl};class rt{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==h||c!==f||d!==m){let g=l*h+c*f+d*m+u*v;g<0&&(h=-h,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),T=Math.sin(x);p=Math.sin(p*x)/T,o=Math.sin(o*x)/T,l=l*p+h*o,c=c*p+f*o,d=d*p+m*o,u=u*p+v*o}else{l=l*p+h*o,c=c*p+f*o,d=d*p+m*o,u=u*p+v*o;const x=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=x,c*=x,d*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+d*u+l*f-c*h,e[t+1]=l*m+d*h+c*u-o*f,e[t+2]=c*m+d*f+o*h-l*u,e[t+3]=d*m-o*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),u=o(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u-h*f*m;break;case"YXZ":this._x=h*d*u+c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u+h*f*m;break;case"ZXY":this._x=h*d*u-c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u-h*f*m;break;case"ZYX":this._x=h*d*u-c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u+h*f*m;break;case"YZX":this._x=h*d*u+c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u-h*f*m;break;case"XZY":this._x=h*d*u-c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u+h*f*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),d=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=i+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new z,dc=new sn;class Ze{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],T=i[4],y=i[7],E=i[2],A=i[5],_=i[8];return r[0]=a*v+o*x+l*E,r[3]=a*g+o*T+l*A,r[6]=a*p+o*y+l*_,r[1]=c*v+d*x+u*E,r[4]=c*g+d*T+u*A,r[7]=c*p+d*y+u*_,r[2]=h*v+f*x+m*E,r[5]=h*g+f*T+m*A,r[8]=h*p+f*y+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,m=t*u+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(i*c-d*n)*v,e[2]=(o*n-i*a)*v,e[3]=h*v,e[4]=(d*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Ze,uc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){const s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?$r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:uc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:uc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),s}const it=Vf();function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ai;class Wf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ai===void 0&&(Ai=zs("canvas")),Ai.width=e.width,Ai.height=e.height;const i=Ai.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xf=0;class gl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ba(i[a].image)):r.push(ba(i[a]))}else r=ba(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let $f=0;const Ea=new z;class Pt extends ui{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=yn,i=yn,r=Dt,a=Mn,o=hn,l=Jt,c=Pt.DEFAULT_ANISOTROPY,d=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Rn(),this.name="",this.source=new gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Od;Pt.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(f+1)/2,E=(p+1)/2,A=(d+h)/4,_=(u+v)/4,M=(m+g)/4;return T>y&&T>E?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=A/n,r=_/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=M/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(h-d)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kf extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Pt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new gl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Kf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class jd extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qf extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,d,u,h,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,d,u,h,f,m,v,g)}set(e,t,n,i,r,a,o,l,c,d,u,h,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,f=a*u,m=o*d,v=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,f=l*u,m=c*d,v=c*u;t[0]=h+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,f=l*u,m=c*d,v=c*u;t[0]=h-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*d,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,f=a*u,m=o*d,v=o*u;t[0]=l*d,t[4]=m*c-f,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*d,t[4]=v-h*u,t[8]=m*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*u+m,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=a*d,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yf,e,Zf)}lookAt(e,t,n){const i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),qn.crossVectors(n,qt),qn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),qn.crossVectors(n,qt)),qn.normalize(),js.crossVectors(qt,qn),i[0]=qn.x,i[4]=js.x,i[8]=qt.x,i[1]=qn.y,i[5]=js.y,i[9]=qt.y,i[2]=qn.z,i[6]=js.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],T=n[7],y=n[11],E=n[15],A=i[0],_=i[4],M=i[8],N=i[12],C=i[1],L=i[5],k=i[9],D=i[13],R=i[2],B=i[6],$=i[10],F=i[14],Y=i[3],V=i[7],G=i[11],K=i[15];return r[0]=a*A+o*C+l*R+c*Y,r[4]=a*_+o*L+l*B+c*V,r[8]=a*M+o*k+l*$+c*G,r[12]=a*N+o*D+l*F+c*K,r[1]=d*A+u*C+h*R+f*Y,r[5]=d*_+u*L+h*B+f*V,r[9]=d*M+u*k+h*$+f*G,r[13]=d*N+u*D+h*F+f*K,r[2]=m*A+v*C+g*R+p*Y,r[6]=m*_+v*L+g*B+p*V,r[10]=m*M+v*k+g*$+p*G,r[14]=m*N+v*D+g*F+p*K,r[3]=x*A+T*C+y*R+E*Y,r[7]=x*_+T*L+y*B+E*V,r[11]=x*M+T*k+y*$+E*G,r[15]=x*N+T*D+y*F+E*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15],x=l*f-c*h,T=o*f-c*u,y=o*h-l*u,E=a*f-c*d,A=a*h-l*d,_=a*u-o*d;return t*(v*x-g*T+p*y)-n*(m*x-g*E+p*A)+i*(m*T-v*E+p*_)-r*(m*y-v*A+g*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+i*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=t*o-n*a,T=t*l-i*a,y=t*c-r*a,E=n*l-i*o,A=n*c-r*o,_=i*c-r*l,M=d*v-u*m,N=d*g-h*m,C=d*p-f*m,L=u*g-h*v,k=u*p-f*v,D=h*p-f*g,R=x*D-T*k+y*L+E*C-A*N+_*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/R;return e[0]=(o*D-l*k+c*L)*B,e[1]=(i*k-n*D-r*L)*B,e[2]=(v*_-g*A+p*E)*B,e[3]=(h*A-u*_-f*E)*B,e[4]=(l*C-a*D-c*N)*B,e[5]=(t*D-i*C+r*N)*B,e[6]=(g*y-m*_-p*T)*B,e[7]=(d*_-h*y+f*T)*B,e[8]=(a*k-o*C+c*M)*B,e[9]=(n*C-t*k-r*M)*B,e[10]=(m*A-v*y+p*x)*B,e[11]=(u*y-d*A-f*x)*B,e[12]=(o*N-a*L-l*M)*B,e[13]=(t*L-n*N+i*M)*B,e[14]=(v*T-m*E-g*x)*B,e[15]=(d*E-u*T+h*x)*B,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,m=r*u,v=a*d,g=a*u,p=o*u,x=l*c,T=l*d,y=l*u,E=n.x,A=n.y,_=n.z;return i[0]=(1-(v+p))*E,i[1]=(f+y)*E,i[2]=(m-T)*E,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(h+p))*A,i[6]=(g+x)*A,i[7]=0,i[8]=(m+T)*_,i[9]=(g-x)*_,i[10]=(1-(h+v))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wi.set(i[0],i[1],i[2]).length();const o=wi.set(i[4],i[5],i[6]).length(),l=wi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),on.copy(this);const c=1/a,d=1/o,u=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=d,on.elements[5]*=d,on.elements[6]*=d,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=fn,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===fn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=fn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===fn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const wi=new z,on=new Qe,Yf=new z(0,0,0),Zf=new z(1,1,1),qn=new z,js=new z,qt=new z,fc=new Qe,pc=new sn;class di{constructor(e=0,t=0,n=0,i=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],u=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pc.setFromEuler(this),this.setFromQuaternion(pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class eu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jf=0;const mc=new z,Ci=new sn,kn=new Qe,er=new z,ms=new z,Qf=new z,jf=new sn,gc=new z(1,0,0),_c=new z(0,1,0),vc=new z(0,0,1),xc={type:"added"},ep={type:"removed"},Ri={type:"childadded",child:null},Ta={type:"childremoved",child:null};class vt extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new z,t=new di,n=new sn,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ze}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(gc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return mc.copy(e).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ms,er,this.up):kn.lookAt(er,ms,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(kn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,Qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vt.DEFAULT_UP=new z(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pn extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tp={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function wa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=fl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wa(a,r,e+1/3),this.g=wa(a,r,e),this.b=wa(a,r,e-1/3)}return it.colorSpaceToWorking(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return it.workingToColorSpace(Gt.copy(this),e),Math.round(st(Gt.r*255,0,255))*65536+Math.round(st(Gt.g*255,0,255))*256+Math.round(st(Gt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,i=Gt.g,r=Gt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=kt){it.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,i=Gt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(tr);const n=Ns(Yn.h,tr.h,t),i=Ns(Yn.s,tr.s,t),r=Ns(Yn.l,tr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ge;Ge.NAMES=tu;class _l{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new _l(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class nu extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ln=new z,Dn=new z,Ca=new z,Un=new z,Li=new z,Pi=new z,Sc=new z,Ra=new z,La=new z,Pa=new z,Ia=new _t,Na=new _t,ka=new _t;class dn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ln.subVectors(e,t),i.cross(ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ln.subVectors(i,t),Dn.subVectors(n,t),Ca.subVectors(e,t);const a=ln.dot(ln),o=ln.dot(Dn),l=ln.dot(Ca),c=Dn.dot(Dn),d=Dn.dot(Ca),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-o*d)*h,m=(a*d-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ia.setScalar(0),Na.setScalar(0),ka.setScalar(0),Ia.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ia,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(e,t,n,i){return ln.subVectors(n,t),Dn.subVectors(e,t),ln.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),ln.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Li.subVectors(i,n),Pi.subVectors(r,n),Ra.subVectors(e,n);const l=Li.dot(Ra),c=Pi.dot(Ra);if(l<=0&&c<=0)return t.copy(n);La.subVectors(e,i);const d=Li.dot(La),u=Pi.dot(La);if(d>=0&&u<=d)return t.copy(i);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Li,a);Pa.subVectors(e,r);const f=Li.dot(Pa),m=Pi.dot(Pa);if(m>=0&&f<=m)return t.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Pi,o);const g=d*m-f*u;if(g<=0&&u-d>=0&&f-m>=0)return Sc.subVectors(r,i),o=(u-d)/(u-d+(f-m)),t.copy(i).addScaledVector(Sc,o);const p=1/(g+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(Li,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),ir.subVectors(this.max,gs),Ii.subVectors(e.a,gs),Ni.subVectors(e.b,gs),ki.subVectors(e.c,gs),Zn.subVectors(Ni,Ii),Jn.subVectors(ki,Ni),mi.subVectors(Ii,ki);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!Da(t,Ii,Ni,ki,ir)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,Ii,Ni,ki,ir))?!1:(sr.crossVectors(Zn,Jn),t=[sr.x,sr.y,sr.z],Da(t,Ii,Ni,ki,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fn=[new z,new z,new z,new z,new z,new z,new z,new z],cn=new z,nr=new Wn,Ii=new z,Ni=new z,ki=new z,Zn=new z,Jn=new z,mi=new z,gs=new z,ir=new z,sr=new z,gi=new z;function Da(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gi.fromArray(s,r);const o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),d=n.dot(gi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const bt=new z,rr=new rt;let np=0;class rn extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?sa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ml(e,this.array)}}class iu extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class su extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ip=new Wn,_s=new z,Ua=new z;class Ln{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ip.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Ua)),this.expandByPoint(_s.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sp=0;const jt=new Qe,Fa=new vt,Di=new z,Yt=new Wn,vs=new Wn,Lt=new z;class Kt extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?su:iu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(Yt.min,vs.min),Yt.expandByPoint(Lt),Lt.addVectors(Yt.max,vs.max),Yt.expandByPoint(Lt)):(Yt.expandByPoint(vs.min),Yt.expandByPoint(vs.max))}Yt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Lt.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),Lt.add(Di)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;const d=new z,u=new z,h=new z,f=new rt,m=new rt,v=new rt,g=new z,p=new z;function x(N,C,L){c[N]=c[C]=c[L]=1,d.fromBufferAttribute(n,N),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),u.sub(d),h.sub(d),m.sub(f),v.sub(f);const k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(k),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(k),o[N].add(g),o[C].add(g),o[L].add(g),l[N].add(p),l[C].add(p),l[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,C=T.length;N<C;++N){const L=T[N],k=L.start,D=L.count;for(let R=k,B=k+D;R<B;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const y=new z,E=new z,A=new z,_=new z;function M(N){A.fromBufferAttribute(i,N),_.copy(A);const C=o[N];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(_,C);const k=E.dot(l[N])<0?-1:1;a.setXYZW(N,y.x,y.y,y.z,k)}for(let N=0,C=n.count;N<C;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,d=new z,u=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let p=0;p<d;p++)h[m++]=c[f++]}return new rn(h,d,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function yc(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Rn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Vt=new z;class vl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?sa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ml(e,this.data.array)}}const Oa=new z,ap=new z,op=new Ze;class ni{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Oa.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Oa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||op.getNormalMatrix(e),i=this.coplanarPoint(Oa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lp=0;class Tn extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ps,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Rd,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const On=new z,Ba=new z,ar=new z,or=new z;class ra{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ba.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),or.copy(this.origin).sub(Ba);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ar),o=or.dot(this.direction),l=-or.dot(ar),c=or.lengthSq(),d=Math.abs(1-a*a);let u,h,f,m;if(d>0)if(u=a*l-o,h=a*o-l,m=r*d,u>=0)if(h>=-m)if(h<=m){const v=1/d;u*=v,h*=v,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ba).addScaledVector(ar,h),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,T=n.z-a.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(d);let _,M,N,C,L,k,D,R,B,$,F,Y;if(y>=E&&y>=A?(N=l,k=u,B=m,Y=p,l>=0?(_=c,M=d,C=h,L=f,D=v,R=g,$=x,F=T):(_=d,M=c,C=f,L=h,D=g,R=v,$=T,F=x)):E>=A?(N=c,k=h,B=v,Y=x,c>=0?(_=d,M=l,C=f,L=u,D=g,R=m,$=T,F=p):(_=l,M=d,C=u,L=f,D=m,R=g,$=p,F=T)):(N=d,k=f,B=g,Y=T,d>=0?(_=l,M=c,C=u,L=h,D=m,R=v,$=p,F=x):(_=c,M=l,C=h,L=u,D=v,R=m,$=x,F=p)),N===0)return null;const V=_/N,G=M/N,K=1/N,re=C-V*k,ce=L-G*k,O=D-V*B,Z=R-G*B,j=$-V*Y,ue=F-G*Y,te=j*Z-ue*O,ae=re*ue-ce*j,Ae=O*ce-Z*re;if(i){if(te<0||ae<0||Ae<0)return null}else if((te<0||ae<0||Ae<0)&&(te>0||ae>0||Ae>0))return null;const ge=te+ae+Ae;if(ge===0)return null;const we=K*(te*k+ae*B+Ae*Y);return(ge>0?we<0:we>0)?null:this.at(we/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bn extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mc=new Qe,_i=new ra,lr=new Ln,bc=new z,cr=new z,dr=new z,ur=new z,Ga=new z,hr=new z,Ec=new z,fr=new z;class St extends vt{constructor(e=new Kt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&(Ga.fromBufferAttribute(u,e),a?hr.addScaledVector(Ga,d):hr.addScaledVector(Ga.sub(t),d))}t.add(hr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(lr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(lr,bc)===null||_i.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=T;y<E;y+=3){const A=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);i=pr(this,p,e,n,c,d,u,A,_,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);i=pr(this,a,e,n,c,d,u,x,T,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=T;y<E;y+=3){const A=y,_=y+1,M=y+2;i=pr(this,p,e,n,c,d,u,A,_,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=g,T=g+1,y=g+2;i=pr(this,a,e,n,c,d,u,x,T,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function cp(s,e,t,n,i,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===li,o),l===null)return null;fr.copy(o),fr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(fr);return c<t.near||c>t.far?null:{distance:c,point:fr.clone(),object:s}}function pr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,cr),s.getVertexPosition(l,dr),s.getVertexPosition(c,ur);const d=cp(s,e,t,n,cr,dr,ur,Ec);if(d){const u=new z;dn.getBarycoord(Ec,cr,dr,ur,u),i&&(d.uv=dn.getInterpolatedAttribute(i,o,l,c,u,new rt)),r&&(d.uv1=dn.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(d.normal=dn.getInterpolatedAttribute(a,o,l,c,u,new z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};dn.getNormal(cr,dr,ur,h.normal),d.face=h,d.barycoord=u}return d}const xs=new _t,Tc=new _t,Ac=new _t,dp=new _t,wc=new Qe,mr=new z,Ha=new Ln,Cc=new Qe,za=new ra;class up extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mr),this.boundingBox.expandByPoint(mr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mr),this.boundingSphere.expandByPoint(mr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1&&(Cc.copy(i).invert(),za.copy(e.ray).applyMatrix4(Cc),!(this.boundingBox!==null&&za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,za)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===df?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Tc.fromBufferAttribute(i.attributes.skinIndex,e),Ac.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(xs.copy(t),t.set(0,0,0,0)):(xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),xs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Ac.getComponent(r);if(a!==0){const o=Tc.getComponent(r);wc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(dp.copy(xs).applyMatrix4(wc),a)}}return t.isVector4&&(t.w=xs.w),t.applyMatrix4(this.bindMatrixInverse)}}class ru extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xl extends Pt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Tt,d=Tt,u,h){super(null,a,o,l,c,d,i,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rc=new Qe,hp=new Qe;class Sl{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:hp;Rc.multiplyMatrices(o,t[r]),Rc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Sl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new xl(t,e,e,hn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new ru),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class qr extends rn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new Qe,Lc=new Qe,gr=[],Pc=new Wn,fp=new Qe,Ss=new St,ys=new Ln;class pp extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),Pc.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),ys.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ui),Lc.multiplyMatrices(n,Ui),Ss.matrixWorld=Lc,Ss.raycast(e,gr);for(let a=0,o=gr.length;a<o;a++){const l=gr[a];l.instanceId=r,l.object=this,t.push(l)}gr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xl(new Float32Array(i*this.count),i,this.count,al,nn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vi=new Ln,mp=new rt(.5,.5),_r=new z;class Vs{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,a=new ni){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],T=r[13],y=r[14],E=r[15];if(i[0].setComponents(c-a,f-d,p-m,E-x).normalize(),i[1].setComponents(c+a,f+d,p+m,E+x).normalize(),i[2].setComponents(c+o,f+u,p+v,E+T).normalize(),i[3].setComponents(c-o,f-u,p-v,E-T).normalize(),n)i[4].setComponents(l,h,g,y).normalize(),i[5].setComponents(c-l,f-h,p-g,E-y).normalize();else if(i[4].setComponents(c-l,f-h,p-g,E-y).normalize(),t===fn)i[5].setComponents(c+l,f+h,p+g,E+y).normalize();else if(t===Hs)i[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);const t=mp.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(_r.x=i.normal.x>0?e.max.x:e.min.x,_r.y=i.normal.y>0?e.max.y:e.min.y,_r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ic=new Qe;class yl{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Vs),n[i].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Vs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new yl().copy(this)}}class au extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yr=new z,Zr=new z,Nc=new Qe,Ms=new ra,vr=new Ln,Va=new z,kc=new z;class Ml extends vt{constructor(e=new Kt,t=new au){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yr.fromBufferAttribute(t,i-1),Zr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yr.distanceTo(Zr);e.setAttribute("lineDistance",new Et(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;Nc.copy(i).invert(),Ms.copy(e.ray).applyMatrix4(Nc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=d.getX(v),x=d.getX(v+1),T=xr(this,e,Ms,l,p,x,v);T&&t.push(T)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(f),p=xr(this,e,Ms,l,v,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=xr(this,e,Ms,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=xr(this,e,Ms,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xr(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Yr.fromBufferAttribute(o,i),Zr.fromBufferAttribute(o,r),t.distanceSqToSegment(Yr,Zr,Va,kc)>n)return;Va.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Va);if(!(c<e.near||c>e.far))return{distance:c,point:kc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Dc=new z,Uc=new z;class gp extends Ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Dc.fromBufferAttribute(t,i),Uc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dc.distanceTo(Uc);e.setAttribute("lineDistance",new Et(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _p extends Ml{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ou extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fc=new Qe,Bo=new ra,Sr=new Ln,yr=new z;class vp extends vt{constructor(e=new Kt,t=new ou){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;Fc.copy(i).invert(),Bo.copy(e.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,v=f;m<v;m++){const g=c.getX(m);yr.fromBufferAttribute(u,g),Oc(yr,g,l,i,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=h,v=f;m<v;m++)yr.fromBufferAttribute(u,m),Oc(yr,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oc(s,e,t,n,i,r,a){const o=Bo.distanceSqToPoint(s);if(o<t){const l=new z;Bo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lu extends Pt{constructor(e=[],t=ns,n,i,r,a,o,l,c,d){super(e,t,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class as extends Pt{constructor(e,t,n=wn,i,r,a,o=Tt,l=Tt,c,d=ci,u=1){if(d!==ci&&d!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class cu extends as{constructor(e,t=wn,n=ns,i,r,a=Tt,o=Tt,l,c=ci){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class du extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vn extends Kt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(u,2));function m(v,g,p,x,T,y,E,A,_,M,N){const C=y/_,L=E/M,k=y/2,D=E/2,R=A/2,B=_+1,$=M+1;let F=0,Y=0;const V=new z;for(let G=0;G<$;G++){const K=G*L-D;for(let re=0;re<B;re++){const ce=re*C-k;V[v]=ce*x,V[g]=K*T,V[p]=R,c.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[p]=A>0?1:-1,d.push(V.x,V.y,V.z),u.push(re/_),u.push(1-G/M),F+=1}}for(let G=0;G<M;G++)for(let K=0;K<_;K++){const re=h+K+B*G,ce=h+K+B*(G+1),O=h+(K+1)+B*(G+1),Z=h+(K+1)+B*G;l.push(re,ce,Z),l.push(ce,O,Z),Y+=6}o.addGroup(f,Y,N),f+=Y,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class aa extends Kt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],u=[],h=[],f=[];let m=0;const v=[],g=n/2;let p=0;x(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2));function x(){const y=new z,E=new z;let A=0;const _=(t-e)/n;for(let M=0;M<=r;M++){const N=[],C=M/r,L=C*(t-e)+e;for(let k=0;k<=i;k++){const D=k/i,R=D*l+o,B=Math.sin(R),$=Math.cos(R);E.x=L*B,E.y=-C*n+g,E.z=L*$,u.push(E.x,E.y,E.z),y.set(B,_,$).normalize(),h.push(y.x,y.y,y.z),f.push(D,1-C),N.push(m++)}v.push(N)}for(let M=0;M<i;M++)for(let N=0;N<r;N++){const C=v[N][M],L=v[N+1][M],k=v[N+1][M+1],D=v[N][M+1];(e>0||N!==0)&&(d.push(C,L,D),A+=3),(t>0||N!==r-1)&&(d.push(L,k,D),A+=3)}c.addGroup(p,A,0),p+=A}function T(y){const E=m,A=new rt,_=new z;let M=0;const N=y===!0?e:t,C=y===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),m++;const L=m;for(let k=0;k<=i;k++){const R=k/i*l+o,B=Math.cos(R),$=Math.sin(R);_.x=N*$,_.y=g*C,_.z=N*B,u.push(_.x,_.y,_.z),h.push(0,C,0),A.x=B*.5+.5,A.y=$*.5*C+.5,f.push(A.x,A.y),m++}for(let k=0;k<i;k++){const D=E+k,R=L+k;y===!0?d.push(R,R+1,D):d.push(R+1,R,D),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qs extends Kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,u=e/o,h=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<d;p++){const x=p*h-a;for(let T=0;T<c;T++){const y=T*u-r;m.push(y,-x,0),v.push(0,0,1),g.push(T/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const T=x+c*p,y=x+c*(p+1),E=x+1+c*(p+1),A=x+1+c*p;f.push(T,y,A),f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ws extends Kt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/i,f=new z,m=new rt;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,d.push(m.x,m.y)}u+=h}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const x=p+g,T=x,y=x+n+1,E=x+n+2,A=x+1;o.push(T,y,A),o.push(y,E,A)}}this.setIndex(o),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class oa extends Kt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new z,h=new z,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],T=p/n,y=a+T*o,E=e*Math.cos(y),A=Math.sqrt(e*e-E*E);let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const N=M/t,C=i+N*r;u.x=-A*Math.cos(C),u.y=E,u.z=A*Math.sin(C),m.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(N+_,1-T),x.push(c++)}d.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const T=d[p][x+1],y=d[p][x],E=d[p+1][x],A=d[p+1][x+1];(p!==0||a>0)&&f.push(T,y,A),(p!==n-1||l<Math.PI)&&f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function os(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Bc(i))i.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bc(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Wt(s){const e={};for(let t=0;t<s.length;t++){const n=os(s[t]);for(const i in n)e[i]=n[i]}return e}function Bc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function xp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function uu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Sp={clone:os,merge:Wt};var yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ei extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class bp extends Ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class An extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mn extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ep extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tp extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ii(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Cs(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Ap(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function wp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class ls{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Cp extends ls{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ki:r=e,o=2*t-n;break;case Xr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ki:a=e,l=2*n-t;break;case Xr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,x=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,T=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let E=0;E!==o;++E)r[E]=p*a[d+E]+x*a[c+E]+T*a[l+E]+y*a[u+E];return r}}class hu extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(i-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}}class Rp extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Lp extends ls{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,u=this.outTangents;if(!d||!u){const m=(n-t)/(i-t),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}const h=o*2,f=e-1;for(let m=0;m!==o;++m){const v=a[c+m],g=a[l+m],p=f*h+m*2,x=u[p],T=u[p+1],y=e*h+m*2,E=d[y],A=d[y+1],_=Ip(n,t,x,E,i);r[m]=fu(_,v,T,A,g)}return r}}function fu(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Pp(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Ip(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=fu(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const l=Pp(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class gn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ii(t,this.TimeBufferType),this.values=ii(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ii(e.times,Array),values:ii(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Cs(e.settings)&&(n.settings={inTangents:ii(e.settings.inTangents,Array),outTangents:ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Lp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Cs(this.settings)&&(Hc(this.settings.inTangents,e),Hc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Cs(this.settings)&&(zc(this.settings.inTangents,e),zc(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&bf(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,h=u-n,f=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[h+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Cs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Hc(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function zc(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Gs;class cs extends gn{constructor(e,t,n){super(e,t,n)}}cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Bs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;class pu extends gn{constructor(e,t,n,i){super(e,t,n,i)}}pu.prototype.ValueTypeName="color";class Xs extends gn{constructor(e,t,n,i){super(e,t,n,i)}}Xs.prototype.ValueTypeName="number";class Np extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let d=c+o;c!==d;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class $s extends gn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Np(this.times,this.values,this.getValueSize(),e)}}$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;class ds extends gn{constructor(e,t,n){super(e,t,n)}}ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Bs;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Jr extends gn{constructor(e,t,n,i){super(e,t,n,i)}}Jr.prototype.ValueTypeName="vector";class Go{constructor(e="",t=-1,n=[],i=hl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Dp(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const d=Ap(l);l=Gc(l,1,d),c=Gc(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Xs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(r);if(d&&d.length>1){const u=d[1];let h=i[u];h||(i[u]=h=[]),h.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function kp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xs;case"vector":case"vector2":case"vector3":case"vector4":return Jr;case"color":return pu;case"quaternion":return $s;case"bool":case"boolean":return cs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Dp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kp(s.type);if(s.times===void 0){const n=[],i=[];wp(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Cs(s.settings)&&(t.settings={inTangents:ii(s.settings.inTangents,Float32Array),outTangents:ii(s.settings.outTangents,Float32Array)}),t}const Gn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Vc(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Vc(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Vc(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Up{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Fp=new Up;class us{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}us.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class Op extends Error{constructor(e,t){super(e),this.response=t}}class mu extends us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:n,onError:i});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Bn[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:T,value:y})=>{if(T)p.close();else{v+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let A=0,_=d.length;A<_;A++){const M=d[A];M.onProgress&&M.onProgress(E)}p.enqueue(y),x()}},T=>{p.error(T)})}}});return new Response(g)}else throw new Op(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Gn.add(`file:${e}`,c);const d=Bn[e];delete Bn[e];for(let u=0,h=d.length;u<h;u++){const f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=Bn[e];if(d===void 0)throw this.manager.itemError(e),c;delete Bn[e];for(let u=0,h=d.length;u<h;u++){const f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Fi=new WeakMap;class Bp extends us{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Fi.get(a);u===void 0&&(u=[],Fi.set(a,u)),u.push({onLoad:t,onError:i})}return a}const o=zs("img");function l(){d(),t&&t(this);const u=Fi.get(this)||[];for(let h=0;h<u.length;h++){const f=u[h];f.onLoad&&f.onLoad(this)}Fi.delete(this),r.manager.itemEnd(e)}function c(u){d(),i&&i(u),Gn.remove(`image:${e}`);const h=Fi.get(this)||[];for(let f=0;f<h.length;f++){const m=h[f];m.onError&&m.onError(u)}Fi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Gp extends us{constructor(e){super(e)}load(e,t,n,i){const r=new Pt,a=new Bp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class la extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class gu extends la{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wa=new Qe,Wc=new z,Xc=new z;class bl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mr=new z,br=new sn,_n=new z;class _u extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mr,br,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,br,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Mr,br,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,br,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new z,$c=new rt,Kc=new rt;class Xt extends _u{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Kc),t.subVectors(Kc,$c)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hp extends bl{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class zp extends la{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Vp extends bl{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}}class Qr extends la{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class El extends _u{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wp extends bl{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tl extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ks{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Xa=new WeakMap;class Xp extends us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Xa.has(a)===!0?(i&&i(Xa.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Xa.set(l,c),Gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Oi=-90,Bi=1;class Ho extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xt(Oi,Bi,e,t);i.layers=this.layers,this.add(i);const r=new Xt(Oi,Bi,e,t);r.layers=this.layers,this.add(r);const a=new Xt(Oi,Bi,e,t);a.layers=this.layers,this.add(a);const o=new Xt(Oi,Bi,e,t);o.layers=this.layers,this.add(o);const l=new Xt(Oi,Bi,e,t);l.layers=this.layers,this.add(l);const c=new Xt(Oi,Bi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class $p extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Kp{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){sn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const a=this._workIndex*r;sn.multiplyQuaternionsFlat(e,a,e,t,e,n),sn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const Al="\\[\\]\\.:\\/",qp=new RegExp("["+Al+"]","g"),wl="[^"+Al+"]",Yp="[^"+Al.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",wl),Jp=/(WCOD+)?/.source.replace("WCOD",Yp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),em=new RegExp("^"+Zp+Jp+Qp+jp+"$"),tm=["material","materials","bones","map"];class nm{constructor(e,t,n){const i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){const t=em.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=nm;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class im{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:$i,endingEnd:$i};for(let c=0;c!==a;++c){const d=r[c].createInterpolant(null);o[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ul,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case hf:for(let d=0,u=l.length;d!==u;++d)l[d].evaluate(a),c[d].accumulateAdditive(o);break;case hl:default:for(let d=0,u=l.length;d!==u;++d)l[d].evaluate(a),c[d].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const a=n===uf;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===dl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ki,i.endingEnd=Ki):(e?i.endingStart=this.zeroSlopeAtStart?Ki:$i:i.endingStart=Xr,t?i.endingEnd=this.zeroSlopeAtEnd?Ki:$i:i.endingEnd=Xr)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const sm=new Float32Array(1);class vu extends ui{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let u=0;u!==r;++u){const h=i[u],f=h.name;let m=d[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;m=new Kp(ut.create(n,f,v),h.ValueTypeName,h.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete u[h],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new hu(new Float32Array(2),new Float32Array(2),1,sm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let a=typeof e=="string"?Go.findByName(i,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=hl),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const d=new im(this,a,t,n);return this._bindAction(d,c),this._addInactiveAction(d,o,r),d}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Go.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const d=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=d,t[d]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function qc(s,e,t,n){const i=rm(n);switch(t){case Wd:return s*e;case al:return s*e/i.components*i.byteLength;case ol:return s*e/i.components*i.byteLength;case bi:return s*e*2/i.components*i.byteLength;case ll:return s*e*2/i.components*i.byteLength;case Xd:return s*e*3/i.components*i.byteLength;case hn:return s*e*4/i.components*i.byteLength;case cl:return s*e*4/i.components*i.byteLength;case Dr:case Ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(s,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(s,8)*Math.max(e,8)/2;case uo:case ho:case po:case mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fo:case Vr:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Po:case Io:case No:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ko:case Do:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wr:case Uo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rm(s){switch(s){case Jt:case Gd:return{byteLength:1,components:1};case Os:case Hd:case Cn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case wn:case il:case nn:return{byteLength:4,components:1};case zd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xu(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function am(s){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,d);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){const m=u[h],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ym=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,f_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,p_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,m_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,y_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,T_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,C_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,P_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:dm,alphatest_fragment:um,alphatest_pars_fragment:hm,aomap_fragment:fm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:xm,iridescence_fragment:Sm,bumpmap_pars_fragment:ym,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:wm,color_pars_vertex:Cm,color_vertex:Rm,common:Lm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Nm,emissivemap_fragment:km,emissivemap_pars_fragment:Dm,colorspace_fragment:Um,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:Gm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Qm,envmap_vertex:zm,fog_vertex:Vm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:$m,gradientmap_pars_fragment:Km,lightmap_pars_fragment:qm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Zm,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:hg,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:xg,morphcolor_vertex:Sg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:wg,normal_vertex:Cg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Ng,opaque_fragment:kg,packing:Dg,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:$g,skinning_pars_vertex:Kg,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:jg,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:a_,background_frag:o_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:d_,cube_frag:u_,depth_vert:h_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:__,linedashed_vert:v_,linedashed_frag:x_,meshbasic_vert:S_,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:b_,meshmatcap_vert:E_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:w_,meshphong_vert:C_,meshphong_frag:R_,meshphysical_vert:L_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:N_,points_vert:k_,points_frag:D_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},ye={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Sn={basic:{uniforms:Wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Wt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Wt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Wt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Wt([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Wt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Wt([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Wt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Wt([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Wt([ye.common,ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Wt([ye.lights,ye.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Sn.physical={uniforms:Wt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Er={r:0,b:0,g:0},G_=new Qe,Su=new Ze;Su.set(-1,0,0,0,1,0,0,0,1);function H_(s,e,t,n,i,r){const a=new Ge(0);let o=i===!0?0:1,l,c,d=null,u=0,h=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){const y=x.backgroundBlurriness>0;T=e.get(T,y)}return T}function m(x){let T=!1;const y=f(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),T=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,T){const y=f(T);y&&y.isCubeTexture?(c===void 0&&(c=new St(new Vn(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:os(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Su),c.material.toneMapped=it.getTransfer(y.colorSpace)!==pt,(d!==y||u!==y.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,h=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new St(new qs(2,2),new Ei({name:"BackgroundMaterial",uniforms:os(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,h=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,T){x.getRGB(Er,uu(s)),t.buffers.color.setClear(Er.r,Er.g,Er.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:v,dispose:p}}function z_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,a=!1;function o(L,k,D,R,B){let $=!1;const F=u(L,R,D,k);r!==F&&(r=F,c(r.object)),$=f(L,R,D,B),$&&m(L,R,D,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(L,k,D,R),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function d(L){return s.deleteVertexArray(L)}function u(L,k,D,R){const B=R.wireframe===!0;let $=n[k.id];$===void 0&&($={},n[k.id]=$);const F=L.isInstancedMesh===!0?L.id:0;let Y=$[F];Y===void 0&&(Y={},$[F]=Y);let V=Y[D.id];V===void 0&&(V={},Y[D.id]=V);let G=V[B];return G===void 0&&(G=h(l()),V[B]=G),G}function h(L){const k=[],D=[],R=[];for(let B=0;B<t;B++)k[B]=0,D[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,k,D,R){const B=r.attributes,$=k.attributes;let F=0;const Y=D.getAttributes();for(const V in Y)if(Y[V].location>=0){const K=B[V];let re=$[V];if(re===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),K===void 0||K.attribute!==re||re&&K.data!==re.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function m(L,k,D,R){const B={},$=k.attributes;let F=0;const Y=D.getAttributes();for(const V in Y)if(Y[V].location>=0){let K=$[V];K===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));const re={};re.attribute=K,K&&K.data&&(re.data=K.data),B[V]=re,F++}r.attributes=B,r.attributesNum=F,r.index=R}function v(){const L=r.newAttributes;for(let k=0,D=L.length;k<D;k++)L[k]=0}function g(L){p(L,0)}function p(L,k){const D=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;D[L]=1,R[L]===0&&(s.enableVertexAttribArray(L),R[L]=1),B[L]!==k&&(s.vertexAttribDivisor(L,k),B[L]=k)}function x(){const L=r.newAttributes,k=r.enabledAttributes;for(let D=0,R=k.length;D<R;D++)k[D]!==L[D]&&(s.disableVertexAttribArray(D),k[D]=0)}function T(L,k,D,R,B,$,F){F===!0?s.vertexAttribIPointer(L,k,D,B,$):s.vertexAttribPointer(L,k,D,R,B,$)}function y(L,k,D,R){v();const B=R.attributes,$=D.getAttributes(),F=k.defaultAttributeValues;for(const Y in $){const V=$[Y];if(V.location>=0){let G=B[Y];if(G===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){const K=G.normalized,re=G.itemSize,ce=e.get(G);if(ce===void 0)continue;const O=ce.buffer,Z=ce.type,j=ce.bytesPerElement,ue=Z===s.INT||Z===s.UNSIGNED_INT||G.gpuType===il;if(G.isInterleavedBufferAttribute){const te=G.data,ae=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ae=G.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)p(V.location+ge,te.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ge=0;ge<V.locationSize;ge++)g(V.location+ge);s.bindBuffer(s.ARRAY_BUFFER,O);for(let ge=0;ge<V.locationSize;ge++)T(V.location+ge,re/V.locationSize,Z,K,ae*j,(Ae+re/V.locationSize*ge)*j,ue)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)p(V.location+te,G.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<V.locationSize;te++)g(V.location+te);s.bindBuffer(s.ARRAY_BUFFER,O);for(let te=0;te<V.locationSize;te++)T(V.location+te,re/V.locationSize,Z,K,re*j,re/V.locationSize*te*j,ue)}}else if(F!==void 0){const K=F[Y];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(V.location,K);break;case 3:s.vertexAttrib3fv(V.location,K);break;case 4:s.vertexAttrib4fv(V.location,K);break;default:s.vertexAttrib1fv(V.location,K)}}}}x()}function E(){N();for(const L in n){const k=n[L];for(const D in k){const R=k[D];for(const B in R){const $=R[B];for(const F in $)d($[F].object),delete $[F];delete R[B]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;const k=n[L.id];for(const D in k){const R=k[D];for(const B in R){const $=R[B];for(const F in $)d($[F].object),delete $[F];delete R[B]}}delete n[L.id]}function _(L){for(const k in n){const D=n[k];for(const R in D){const B=D[R];if(B[L.id]===void 0)continue;const $=B[L.id];for(const F in $)d($[F].object),delete $[F];delete B[L.id]}}}function M(L){for(const k in n){const D=n[k],R=L.isInstancedMesh===!0?L.id:0,B=D[R];if(B!==void 0){for(const $ in B){const F=B[$];for(const Y in F)d(F[Y].object),delete F[Y];delete B[$]}delete D[R],Object.keys(D).length===0&&delete n[k]}}}function N(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function V_(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(s.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==hn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Jt&&_!==nn&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Fe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:y,maxSamples:E,samples:A}}function X_(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ni,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?d(null):c();else{const x=r?0:n,T=x*4;let y=p.clippingState||null;l.value=y,y=d(m,h,T,f);for(let E=0;E!==T;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,y=f;T!==v;++T,y+=4)a.copy(u[T]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class Cl extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Vn(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Zi});r.uniforms.tEquirect.value=t;const a=new St(i,r),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=Dt),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Yc=256,$_=3,K_=20,yu=256,Mu=16,q_=3,Y_=new z,Z_=new Ge;class jr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new St(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Y_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Z_));const g=new Ho(n,i,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yc,Qd(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===Fs?this._setSize(e.image.length===0?Yc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Zc(e,!1,!1),n=Math.log2(e)-$_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ns||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=Q_());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mu);for(let a=0;a<=n;a++){const o=jr.lodToRoughness(a,n);if(a>n-q_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(yu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j_());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function Zc(s,e,t){return new Cl(s,{minFilter:Mn,generateMipmaps:e,type:Cn,colorSpace:Qt,depthBuffer:t})}function Ys(s,e,t){return new Ei({name:s,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:$t,blending:Zi,depthTest:!1,depthWrite:!1})}function J_(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Q_(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j_(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jc(){return Ys("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qc(){return Ys("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e0(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===_a||f===va)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new Cl(m.height);return v.fromEquirectangularTexture(s,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,m=f===_a||f===va,v=f===ns||f===Fs;if(m||v){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new jr(s)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const x=h.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new jr(s)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,f){return f===_a?h.mapping=ns:f===va&&(h.mapping=Fs),h}function l(h){let f=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&f++;return f===m}function c(h){const f=h.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(h){const f=h.target;f.removeEventListener("dispose",d);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function t0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ji("WebGLRenderer: "+n+" extension not supported."),i}}}function n0(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(m){const v=m.attributes;for(const g in v)e.update(v[g],s.ARRAY_BUFFER)}function u(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,T=g.count>=65535?su:iu,y=new T(Math.ceil(x/3)*6,1),E=y.array;if(v!==null){const _=v.array;p=v.version;for(let M=0,N=0;M<x;M+=3){const C=_[M+0],L=_[M+1],k=_[M+2];E[N++]=C,E[N++]=L,E[N++]=L,E[N++]=k,E[N++]=k,E[N++]=C}}else{p=g.version;for(let _=0,M=0;_<x;_+=3){const N=_+0,C=_+1,L=_+2;E[M++]=N,E[M++]=C,E[M++]=C,E[M++]=L,E[M++]=L,E[M++]=N}}y.version=p;const A=r.get(m);A&&e.remove(A),r.set(m,y)}function h(m){const v=r.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in i){const v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function i0(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){s.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,u*a,f),t.update(h,n,f))}function d(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function s0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function r0(s,e,t){const n=new WeakMap,i=new _t;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let E=o.attributes.position.count*y,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*A*4*u),M=new jd(_,E,A,u);M.type=nn,M.needsUpdate=!0;const N=y*4;for(let L=0;L<u;L++){const k=p[L],D=x[L],R=T[L],B=E*A*4*L;for(let $=0;$<k.count;$++){const F=$*N;m===!0&&(i.fromBufferAttribute(k,$),_[B+F+0]=i.x,_[B+F+1]=i.y,_[B+F+2]=i.z,_[B+F+3]=0),v===!0&&(i.fromBufferAttribute(D,$),_[B+F+4]=i.x,_[B+F+5]=i.y,_[B+F+6]=i.z,_[B+F+7]=0),g===!0&&(i.fromBufferAttribute(R,$),_[B+F+8]=i.x,_[B+F+9]=i.y,_[B+F+10]=i.z,_[B+F+11]=R.itemSize===4?i.w:1)}}h={count:u,texture:M,size:new rt(E,A)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function a0(s,e,t,n,i){let r=new WeakMap;function a(c){const d=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const o0={[Pd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Nd]:"CINEON_TONE_MAPPING",[kd]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Dd]:"CUSTOM_TONE_MAPPING"};function l0(s,e,t,n,i,r){const a=new En(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new Kt;d.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Et([0,2,0,0,2,0],2));const u=new bp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new St(d,u),f=new El(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,x=null,T=[],y=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let _=0;_<T.length;_++){const M=T[_];M.setSize&&M.setSize(E,A)}},this.setEffects=function(E){T=E,y=T.length>0&&T[0].isRenderPass===!0;const A=a.width,_=a.height;T.length>0&&o===null&&(o=new En(A,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new En(A,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));const M=i===!0&&T.some(N=>N.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new as(A,_),r===!0&&(c.format=oi,c.type=ss)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let N=0;N<T.length;N++){const C=T[N];C.setSize&&C.setSize(A,_),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===Hn&&T.length===0)return!1;if(x=A,A!==null){const _=A.width,M=A.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Hn,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=p,g=!0;let _=a,M=o;for(let N=0;N<T.length;N++){const C=T[N];C.enabled!==!1&&(C.render(E,M,_,A),C.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(m!==E.outputColorSpace||v!==E.toneMapping){m=E.outputColorSpace,v=E.toneMapping,u.defines={},it.getTransfer(m)===pt&&(u.defines.SRGB_TRANSFER="");const N=o0[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(x),E.render(h,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),u.dispose()}}const bu=new Pt,Eu=new as(1,1),Tu=new cu(1),Au=new jd,wu=new qf,Cu=new lu,jc=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function hs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=jc[i];if(r===void 0&&(r=new Float32Array(i),jc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function At(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ca(s,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function c0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function d0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function u0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function h0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function f0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;id.set(n),s.uniformMatrix2fv(this.addr,!1,id),wt(t,n)}}function p0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;nd.set(n),s.uniformMatrix3fv(this.addr,!1,nd),wt(t,n)}}function m0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;td.set(n),s.uniformMatrix4fv(this.addr,!1,td),wt(t,n)}}function g0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function _0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function v0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function x0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function S0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function M0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function b0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function da(s){return s.version===0&&(s.compareFunction=Yd,s.needsUpdate=!0),s}function E0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=da(Eu):r=bu,t.setTexture2D(e||r,i)}function T0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wu,i)}function A0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=da(Tu):r=Cu,t.setTextureCube(e||r,i)}function w0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Au,i)}function C0(s){switch(s){case 5126:return c0;case 35664:return d0;case 35665:return u0;case 35666:return h0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return x0;case 5125:return S0;case 36294:return y0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return w0}}function R0(s,e){s.uniform1fv(this.addr,e)}function L0(s,e){const t=hs(e,this.size,2);s.uniform2fv(this.addr,t)}function P0(s,e){const t=hs(e,this.size,3);s.uniform3fv(this.addr,t)}function I0(s,e){const t=hs(e,this.size,4);s.uniform4fv(this.addr,t)}function N0(s,e){const t=hs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function k0(s,e){const t=hs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function D0(s,e){const t=hs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function U0(s,e){s.uniform1iv(this.addr,e)}function F0(s,e){s.uniform2iv(this.addr,e)}function O0(s,e){s.uniform3iv(this.addr,e)}function B0(s,e){s.uniform4iv(this.addr,e)}function G0(s,e){s.uniform1uiv(this.addr,e)}function H0(s,e){s.uniform2uiv(this.addr,e)}function z0(s,e){s.uniform3uiv(this.addr,e)}function V0(s,e){s.uniform4uiv(this.addr,e)}function W0(s,e,t){const n=this.cache,i=e.length,r=ca(t,i);At(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=da(Eu):a=bu;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function X0(s,e,t){const n=this.cache,i=e.length,r=ca(t,i);At(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||wu,r[a])}function $0(s,e,t){const n=this.cache,i=e.length,r=ca(t,i);At(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=da(Tu):a=Cu;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function K0(s,e,t){const n=this.cache,i=e.length,r=ca(t,i);At(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Au,r[a])}function q0(s){switch(s){case 5126:return R0;case 35664:return L0;case 35665:return P0;case 35666:return I0;case 35674:return N0;case 35675:return k0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return G0;case 36294:return H0;case 36295:return z0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}class Y0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}}class Z0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}}class J0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function sd(s,e){s.seq.push(e),s.map[e.id]=e}function Q0(s,e,t){const n=s.name,i=n.length;for($a.lastIndex=0;;){const r=$a.exec(n),a=$a.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){sd(t,c===void 0?new Y0(o,s,e):new Z0(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new J0(o),sd(t,u)),t=u}}}class Br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q0(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function rd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const j0=37297;let ev=0;function tv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ad=new Ze;function nv(s){it._getMatrix(ad,it.workingColorSpace,s);const e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case $r:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function od(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(s.getShaderSource(e),o)}else return r}function iv(s,e){const t=nv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const sv={[Pd]:"Linear",[Id]:"Reinhard",[Nd]:"Cineon",[kd]:"ACESFilmic",[Ud]:"AgX",[Fd]:"Neutral",[Dd]:"Custom"};function rv(s,e){const t=sv[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tr=new z;function av(){it.getLuminanceCoefficients(Tr);const s=Tr.x.toFixed(4),e=Tr.y.toFixed(4),t=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function lv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Rs(s){return s!==""}function ld(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(s){return s.replace(dv,uv)}function uv(s,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zo(t)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(s){return s.replace(hv,fv)}function fv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ud(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const pv={[Nr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function mv(s){return pv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gv={[Fs]:"ENVMAP_MODE_REFRACTION"};function _v(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vv={[Ld]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function xv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":vv[s.combine]||"ENVMAP_BLENDING_NONE"}function Sv(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=_v(t),u=xv(t),h=ov(t),f=lv(r),m=i.createProgram();let v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(v=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?et.tonemapping_pars_fragment:"",t.toneMapping!==Hn?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=zo(a),a=ld(a,t),a=cd(a,t),o=zo(o),o=ld(o,t),o=cd(o,t),a=dd(a),o=dd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+v+a,T=p+g+o,y=rd(i,i.VERTEX_SHADER,x),E=rd(i,i.FRAGMENT_SHADER,T);i.attachShader(m,y),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(C){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(m)||"",k=i.getShaderInfoLog(y)||"",D=i.getShaderInfoLog(E)||"",R=L.trim(),B=k.trim(),$=D.trim();let F=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,E);else{const V=od(i,y,"vertex"),G=od(i,E,"fragment");Ve("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+V+`
`+G)}else R!==""?Fe("WebGLProgram: Program Info Log:",R):(B===""||$==="")&&(Y=!1);Y&&(C.diagnostics={runnable:F,programLog:R,vertexShader:{log:B,prefix:v},fragmentShader:{log:$,prefix:g}})}i.deleteShader(y),i.deleteShader(E),_=new Br(i,m),M=cv(i,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,j0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}let yv=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bv(e),t.set(e,n)),n}}class bv{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function Ev(s){return s===bi||s===Vr||s===Wr}function Tv(s,e,t,n,i,r){const a=new eu,o=new Mv,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,N,C,L,k){const D=C.fog,R=L.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||B,$),Y=h[_.type];let V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const G=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=G!==void 0?G.length:0;let re=0;R.morphAttributes.position!==void 0&&(re=1),R.morphAttributes.normal!==void 0&&(re=2),R.morphAttributes.color!==void 0&&(re=3);let ce,O,Z,j;if(Y){const Se=Sn[Y];ce=Se.vertexShader,O=Se.fragmentShader}else{ce=_.vertexShader,O=_.fragmentShader;const Se=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,Se,ft),Z=Se.id,j=ft.id}const ue=s.getRenderTarget(),te=s.state.buffers.depth.getReversed(),ae=L.isInstancedMesh===!0,Ae=L.isBatchedMesh===!0,ge=!!_.map,we=!!_.matcap,ke=!!F,Te=ke&&F.isPMREMTexture===!0,ze=!!_.aoMap,Xe=!!_.lightMap,lt=!!_.bumpMap&&_.wireframe===!1,Be=!!_.normalMap,$e=!!_.displacementMap,Ke=!!_.emissiveMap,He=!!_.metalnessMap,nt=!!_.roughnessMap,be=_.anisotropy>0,P=_.clearcoat>0,De=_.diffuseRoughness>0,Re=_.dispersion>0,We=_.retroreflectivity>0,se=_.iridescence>0,Ye=_.sheen>0,Ee=_.transmission>0,Ie=be&&!!_.anisotropyMap,w=P&&!!_.clearcoatMap,S=P&&!!_.clearcoatNormalMap,H=P&&!!_.clearcoatRoughnessMap,oe=De&&!!_.diffuseRoughnessMap,ie=se&&!!_.iridescenceMap,he=se&&!!_.iridescenceThicknessMap,ve=Ye&&!!_.sheenColorMap,Q=Ye&&!!_.sheenRoughnessMap,ee=!!_.specularMap,pe=!!_.specularColorMap,I=!!_.specularIntensityMap,ne=Ee&&!!_.transmissionMap,J=Ee&&!!_.thicknessMap,me=!!_.gradientMap,de=!!_.alphaMap,fe=_.alphaTest>0,Ue=!!_.alphaHash,je=!!_.extensions;let le=Hn;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(le=s.toneMapping);const Oe=Te?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Je={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:O,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Ae,batchingColor:Ae&&L._colorsTexture!==null,instancing:ae,instancingColor:ae&&L.instanceColor!==null,instancingMorph:ae&&L.morphTexture!==null,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ge,matcap:we,envMap:ke,envMapMode:ke&&F.mapping,envMapPMREM:Te,envMapMaxLod:Te?Oe.length-1:null,envMapSize:Te?Oe[0].width:null,aoMap:ze,lightMap:Xe,bumpMap:lt,normalMap:Be,displacementMap:$e,emissiveMap:Ke,normalMapObjectSpace:Be&&_.normalMapType===mf,normalMapTangentSpace:Be&&_.normalMapType===Oo,packedNormalMap:Be&&_.normalMapType===Oo&&Ev(_.normalMap.format),metalnessMap:He,roughnessMap:nt,anisotropy:be,anisotropyMap:Ie,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:De,diffuseRoughnessMap:oe,dispersion:Re,retroreflection:We,iridescence:se,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Ye,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:pe,specularIntensityMap:I,transmission:Ee,transmissionMap:ne,thicknessMap:J,gradientMap:me,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:Ue,combine:_.combine,mapUv:ge&&f(_.map.channel),aoMapUv:ze&&f(_.aoMap.channel),lightMapUv:Xe&&f(_.lightMap.channel),bumpMapUv:lt&&f(_.bumpMap.channel),normalMapUv:Be&&f(_.normalMap.channel),displacementMapUv:$e&&f(_.displacementMap.channel),emissiveMapUv:Ke&&f(_.emissiveMap.channel),metalnessMapUv:He&&f(_.metalnessMap.channel),roughnessMapUv:nt&&f(_.roughnessMap.channel),anisotropyMapUv:Ie&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:ee&&f(_.specularMap.channel),specularColorMapUv:pe&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:ne&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Be||be),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(ge||de),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:ge&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:Ke&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)M.push(N),M.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(g(M,_),p(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const M=h[_.type];let N;if(M){const C=Sn[M];N=Sp.clone(C.uniforms)}else N=_.uniforms;return N}function T(_,M){let N=d.get(M);return N!==void 0?++N.usedTimes:(N=new Sv(s,M,_,i),c.push(N),d.set(M,N)),N}function y(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:A}}function Av(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function wv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function hd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function fd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,v,g,p){let x=s[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},s[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=m,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=g,x.group=p),e++,x}function l(h,f,m,v,g,p,x){x.reversedDepth===!0&&(g=-g);const T=o(h,f,m,v,g,p);m.transmission>0?n.push(T):m.transparent===!0?i.push(T):t.push(T)}function c(h,f,m,v,g,p){const x=o(h,f,m,v,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?i.unshift(x):t.unshift(x)}function d(h,f){t.length>1&&t.sort(h||wv),n.length>1&&n.sort(f||hd),i.length>1&&i.sort(f||hd)}function u(){for(let h=e,f=s.length;h<f;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:d}}function Cv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new fd,s.set(n,[a])):i>=r.length?(a=new fd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Rv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Lv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Pv=0;function Iv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Nv(s){const e=new Rv,t=Lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const i=new z,r=new Qe,a=new Qe;function o(c){let d=0,u=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,T=0,y=0,E=0,A=0,_=0,M=0,N=0,C=0;c.sort(Iv);for(let k=0,D=c.length;k<D;k++){const R=c[k],B=R.color,$=R.intensity,F=R.distance;let Y=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===bi?Y=R.shadow.map.texture:Y=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=B.r*$,u+=B.g*$,h+=B.b*$;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],$);C++}else if(R.isSunLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=Y;const re=G.getViewportCount();for(let ce=0;ce<re;ce++)n.sunShadowMatrix[v+ce]=G.getMatrix(ce),n.sunShadowCascade[v+ce]=G._cascadeData[ce];v+=re,m++}n.sun[f]=V,f++}else if(R.isDirectionalLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=R.shadow.matrix,E++}n.directional[g]=V,g++}else if(R.isSpotLight){const V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(B).multiplyScalar($),V.distance=F,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;const G=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,G.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[x]=G.matrix,R.castShadow){const K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=Y,_++}x++}else if(R.isRectAreaLight){const V=e.get(R);V.color.copy(B).multiplyScalar($),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=V,T++}else if(R.isPointLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const G=R.shadow,K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=R.shadow.matrix,A++}n.point[p]=V,p++}else if(R.isHemisphereLight){const V=e.get(R);V.skyColor.copy(R.color).multiplyScalar($),V.groundColor.copy(R.groundColor).multiplyScalar($),n.hemi[y]=V,y++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==T||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==A||L.numSpotShadows!==_||L.numSpotMaps!==M||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=T,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=x,L.rectAreaLength=T,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=A,L.numSpotShadows=_,L.numSpotMaps=M,L.numLightProbes=C,n.version=Pv++)}function l(c,d){let u=0,h=0,f=0,m=0,v=0,g=0;const p=d.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){const y=c[x];if(y.isSunLight){const E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),u++}else if(y.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),h++}else if(y.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function pd(s){const e=new Nv(s),t=[],n=[],i=[];function r(u){d.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new pd(s),e.set(i,[o])):r>=a.length?(o=new pd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ov=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],md=new Qe,bs=new z,Ka=new z;function Bv(s,e,t){let n=new Vs;const i=new rt,r=new rt,a=new _t,o=new Ep,l=new Tp,c={},d=t.maxTextureSize,u={[li]:$t,[$t]:li,[Zt]:Zt},h=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new Kt;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new St(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let p=this.type;this.render=function(A,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===wd&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);const N=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Zi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const D=p!==this.type;D&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=A.length;R<B;R++){const $=A[R],F=$.shadow;if(F===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const Y=F.getFrameExtents();i.multiply(Y),r.copy(F.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/Y.x),i.x=r.x*Y.x,F.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/Y.y),i.y=r.y*Y.y,F.mapSize.y=r.y));const V=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===As){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new En(i.x,i.y,{format:bi,type:Cn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),F.map.texture.name=$.name+".shadowMap",F.map.depthTexture=new as(i.x,i.y,nn),F.map.depthTexture.name=$.name+".shadowMapDepth",F.map.depthTexture.format=ci,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Tt,F.map.depthTexture.magFilter=Tt}else $.isPointLight?(F.map=new Cl(i.x),F.map.depthTexture=new cu(i.x,wn)):(F.map=new En(i.x,i.y),F.map.depthTexture=new as(i.x,i.y,wn)),F.map.depthTexture.name=$.name+".shadowMap",F.map.depthTexture.format=ci,this.type===Nr?(F.map.depthTexture.compareFunction=V?qd:Kd,F.map.depthTexture.minFilter=Dt,F.map.depthTexture.magFilter=Dt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Tt,F.map.depthTexture.magFilter=Tt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);const G=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();$.isPointLight!==!0&&F.updateMatrices($,M);const K=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let re=0;re<G;re++){const ce=F.getCamera(re);if($.isPointLight){const O=F.camera,Z=F.matrix,j=$.distance||O.far;j!==O.far&&(O.far=j,O.updateProjectionMatrix()),bs.setFromMatrixPosition($.matrixWorld),O.position.copy(bs),Ka.copy(O.position),Ka.add(Fv[re]),O.up.copy(Ov[re]),O.lookAt(Ka),O.updateMatrixWorld(),Z.makeTranslation(-bs.x,-bs.y,-bs.z),md.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),F._frustum.setFromProjectionMatrix(md,O.coordinateSystem,O.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,re),s.clear();else{re===0&&(s.setRenderTarget(F.map),s.clear());const O=F.getViewport(re);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),k.viewport(a)}n=F.getFrustum(re),y(_,M,ce,$,K,this.type)}F.isPointLightShadow!==!0&&this.type===As&&x(F,M),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(N,C,L)};function x(A,_){const M=e.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new En(i.x,i.y,{format:bi,type:Cn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(_,null,M,h,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(_,null,M,f,v,null)}function T(A,_,M,N){let C=null;const L=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const k=C.uuid,D=_.uuid;let R=c[k];R===void 0&&(R={},c[k]=R);let B=R[D];B===void 0&&(B=C.clone(),R[D]=B,_.addEventListener("dispose",E)),C=B}if(C.visible=_.visible,C.wireframe=_.wireframe,N===As?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=s.properties.get(C);k.light=M}return C}function y(A,_,M,N,C,L){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===As)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const R=e.update(A),B=A.material;if(Array.isArray(B)){const $=R.groups;for(let F=0,Y=$.length;F<Y;F++){const V=$[F],G=B[V.materialIndex];if(G&&G.visible){const K=T(A,G,N,L);A.onBeforeShadow(s,A,_,M,R,K,V),s.renderBufferDirect(M,null,R,K,A,V),A.onAfterShadow(s,A,_,M,R,K,V)}}}else if(B.visible){const $=T(A,B,N,L);A.onBeforeShadow(s,A,_,M,R,$,null),s.renderBufferDirect(M,null,R,$,A,null),A.onAfterShadow(s,A,_,M,R,$,null)}}const D=A.children;for(let R=0,B=D.length;R<B;R++)y(D[R],_,M,N,C,L)}function E(A){A.target.removeEventListener("dispose",E);for(const M in c){const N=c[M],C=A.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Gv(s,e){function t(){let I=!1;const ne=new _t;let J=null;const me=new _t(0,0,0,0);return{setMask:function(de){J!==de&&!I&&(s.colorMask(de,de,de,de),J=de)},setLocked:function(de){I=de},setClear:function(de,fe,Ue,je,le){le===!0&&(de*=je,fe*=je,Ue*=je),ne.set(de,fe,Ue,je),me.equals(ne)===!1&&(s.clearColor(de,fe,Ue,je),me.copy(ne))},reset:function(){I=!1,J=null,me.set(-1,0,0,0)}}}function n(){let I=!1,ne=!1,J=null,me=null,de=null;return{setReversed:function(fe){if(ne!==fe){const Ue=e.get("EXT_clip_control");fe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ne=fe;const je=de;de=null,this.setClear(je)}},getReversed:function(){return ne},setTest:function(fe){fe?te(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(fe){J!==fe&&!I&&(s.depthMask(fe),J=fe)},setFunc:function(fe){if(ne&&(fe=Af[fe]),me!==fe){switch(fe){case ja:s.depthFunc(s.NEVER);break;case eo:s.depthFunc(s.ALWAYS);break;case to:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case no:s.depthFunc(s.EQUAL);break;case io:s.depthFunc(s.GEQUAL);break;case so:s.depthFunc(s.GREATER);break;case ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=fe}},setLocked:function(fe){I=fe},setClear:function(fe){de!==fe&&(de=fe,ne&&(fe=1-fe),s.clearDepth(fe))},reset:function(){I=!1,J=null,me=null,de=null,ne=!1}}}function i(){let I=!1,ne=null,J=null,me=null,de=null,fe=null,Ue=null,je=null,le=null;return{setTest:function(Oe){I||(Oe?te(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!I&&(s.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,Je,Se){(J!==Oe||me!==Je||de!==Se)&&(s.stencilFunc(Oe,Je,Se),J=Oe,me=Je,de=Se)},setOp:function(Oe,Je,Se){(fe!==Oe||Ue!==Je||je!==Se)&&(s.stencilOp(Oe,Je,Se),fe=Oe,Ue=Je,je=Se)},setLocked:function(Oe){I=Oe},setClear:function(Oe){le!==Oe&&(s.clearStencil(Oe),le=Oe)},reset:function(){I=!1,ne=null,J=null,me=null,de=null,fe=null,Ue=null,je=null,le=null}}}const r=new t,a=new n,o=new i;let l={};const c=new WeakMap;let d={},u={},h={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,T=null,y=null,E=null,A=null,_=null,M=new Ge(0,0,0),N=0,C=!1,L=null,k=null,D=null,R=null,B=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Y=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Y>=2);let G=null,K={};const re=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),O=new _t().fromArray(re),Z=new _t().fromArray(ce);function j(I,ne,J,me){const de=new Uint8Array(4),fe=s.createTexture();s.bindTexture(I,fe),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<J;Ue++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ne+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return fe}const ue={};ue[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),ue[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ue[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(Us),lt(!1),Be(tc),te(s.CULL_FACE),ze(Zi);function te(I){d[I]!==!0&&(s.enable(I),d[I]=!0)}function ae(I){d[I]!==!1&&(s.disable(I),d[I]=!1)}function Ae(I,ne){return h[I]!==ne?(s.bindFramebuffer(I,ne),h[I]=ne,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ne),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function ge(I,ne){let J=m,me=!1;if(I){J=f.get(ne),J===void 0&&(J=[],f.set(ne,J));const de=I.textures;if(J.length!==de.length||J[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Ue=de.length;fe<Ue;fe++)J[fe]=s.COLOR_ATTACHMENT0+fe;J.length=de.length,me=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,me=!0);me&&s.drawBuffers(J)}function we(I){return v!==I?(s.useProgram(I),v=I,!0):!1}const ke={[Wi]:s.FUNC_ADD,[Wh]:s.FUNC_SUBTRACT,[Xh]:s.FUNC_REVERSE_SUBTRACT};ke[$h]=s.MIN,ke[Kh]=s.MAX;const Te={[qh]:s.ZERO,[Yh]:s.ONE,[Zh]:s.SRC_COLOR,[Cd]:s.SRC_ALPHA,[nf]:s.SRC_ALPHA_SATURATE,[ef]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[Rd]:s.ONE_MINUS_SRC_ALPHA,[tf]:s.ONE_MINUS_DST_COLOR,[jh]:s.ONE_MINUS_DST_ALPHA,[sf]:s.CONSTANT_COLOR,[rf]:s.ONE_MINUS_CONSTANT_COLOR,[af]:s.CONSTANT_ALPHA,[of]:s.ONE_MINUS_CONSTANT_ALPHA};function ze(I,ne,J,me,de,fe,Ue,je,le,Oe){if(I===Zi){g===!0&&(ae(s.BLEND),g=!1);return}if(g===!1&&(te(s.BLEND),g=!0),I!==Vh){if(I!==p||Oe!==C){if((x!==Wi||E!==Wi)&&(s.blendEquation(s.FUNC_ADD),x=Wi,E=Wi),Oe)switch(I){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nc:s.blendFunc(s.ONE,s.ONE);break;case ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ve("WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ic:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I);break}T=null,y=null,A=null,_=null,M.set(0,0,0),N=0,p=I,C=Oe}return}de=de||ne,fe=fe||J,Ue=Ue||me,(ne!==x||de!==E)&&(s.blendEquationSeparate(ke[ne],ke[de]),x=ne,E=de),(J!==T||me!==y||fe!==A||Ue!==_)&&(s.blendFuncSeparate(Te[J],Te[me],Te[fe],Te[Ue]),T=J,y=me,A=fe,_=Ue),(je.equals(M)===!1||le!==N)&&(s.blendColor(je.r,je.g,je.b,le),M.copy(je),N=le),p=I,C=!1}function Xe(I,ne){I.side===Zt?ae(s.CULL_FACE):te(s.CULL_FACE);let J=I.side===$t;ne&&(J=!J),lt(J),I.blending===Ps&&I.transparent===!1?ze(Zi):ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(I){L!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),L=I)}function Be(I){I!==Hh?(te(s.CULL_FACE),I!==k&&(I===tc?s.cullFace(s.BACK):I===zh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),k=I}function $e(I){I!==D&&(F&&s.lineWidth(I),D=I)}function Ke(I,ne,J){I?(te(s.POLYGON_OFFSET_FILL),(R!==ne||B!==J)&&(R=ne,B=J,a.getReversed()&&(ne=-ne,J=-J),s.polygonOffset(ne,J))):ae(s.POLYGON_OFFSET_FILL)}function He(I){I?te(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function nt(I){I===void 0&&(I=s.TEXTURE0+$-1),G!==I&&(s.activeTexture(I),G=I)}function be(I,ne,J){J===void 0&&(G===null?J=s.TEXTURE0+$-1:J=G);let me=K[J];me===void 0&&(me={type:void 0,texture:void 0},K[J]=me),(me.type!==I||me.texture!==ne)&&(G!==J&&(s.activeTexture(J),G=J),s.bindTexture(I,ne||ue[I]),me.type=I,me.texture=ne)}function P(){const I=K[G];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function De(){try{s.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Re(){try{s.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function We(){try{s.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function se(){try{s.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ie(){try{s.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function w(){try{s.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function S(){try{s.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function H(){try{s.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function oe(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ie(I,ne){u[I]!==ne&&(s.pixelStorei(I,ne),u[I]=ne)}function he(I){O.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),O.copy(I))}function ve(I){Z.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function Q(I,ne){let J=c.get(ne);J===void 0&&(J=new WeakMap,c.set(ne,J));let me=J.get(I);me===void 0&&(me=s.getUniformBlockIndex(ne,I.name),s.uniformBlockBinding(ne,me,me),J.set(I,me))}function ee(I,ne,J){const de=c.get(ne).get(I);l[de]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,J),l[de]=J)}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},u={},G=null,K={},h={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,T=null,y=null,E=null,A=null,_=null,M=new Ge(0,0,0),N=0,C=!1,L=null,k=null,D=null,R=null,B=null,O.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ae,bindFramebuffer:Ae,drawBuffers:ge,useProgram:we,setBlending:ze,setMaterial:Xe,setFlipSided:lt,setCullFace:Be,setLineWidth:$e,setPolygonOffset:Ke,setScissorTest:He,activeTexture:nt,bindTexture:be,unbindTexture:P,compressedTexImage2D:De,compressedTexImage3D:Re,texImage2D:S,texImage3D:H,pixelStorei:ie,getParameter:oe,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Ie,texStorage3D:w,texSubImage2D:We,texSubImage3D:se,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ee,scissor:he,viewport:ve,reset:pe}}function Hv(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,d=new WeakMap,u=new Set;let h;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(w=>m.delete(w));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,S){return g?new OffscreenCanvas(w,S):zs("canvas")}function x(w,S,H){let oe=1;const ie=Ie(w);if((ie.width>H||ie.height>H)&&(oe=H/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const he=Math.floor(oe*ie.width),ve=Math.floor(oe*ie.height);h===void 0&&(h=p(he,ve));const Q=S?p(he,ve):h;return Q.width=he,Q.height=ve,Q.getContext("2d").drawImage(w,0,0,he,ve),Fe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ve+")."),Q}else return"data"in w&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function T(w){return w.generateMipmaps}function y(w){s.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(w,S,H,oe,ie,he=!1){if(w!==null){if(s[w]!==void 0)return s[w];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(H===s.FLOAT&&(Q=s.R32F),H===s.HALF_FLOAT&&(Q=s.R16F),H===s.UNSIGNED_BYTE&&(Q=s.R8),H===s.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),H===s.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),S===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.R8UI),H===s.UNSIGNED_SHORT&&(Q=s.R16UI),H===s.UNSIGNED_INT&&(Q=s.R32UI),H===s.BYTE&&(Q=s.R8I),H===s.SHORT&&(Q=s.R16I),H===s.INT&&(Q=s.R32I)),S===s.RG&&(H===s.FLOAT&&(Q=s.RG32F),H===s.HALF_FLOAT&&(Q=s.RG16F),H===s.UNSIGNED_BYTE&&(Q=s.RG8),H===s.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),H===s.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RG8UI),H===s.UNSIGNED_SHORT&&(Q=s.RG16UI),H===s.UNSIGNED_INT&&(Q=s.RG32UI),H===s.BYTE&&(Q=s.RG8I),H===s.SHORT&&(Q=s.RG16I),H===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),H===s.UNSIGNED_INT&&(Q=s.RGB32UI),H===s.BYTE&&(Q=s.RGB8I),H===s.SHORT&&(Q=s.RGB16I),H===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),H===s.UNSIGNED_INT&&(Q=s.RGBA32UI),H===s.BYTE&&(Q=s.RGBA8I),H===s.SHORT&&(Q=s.RGBA16I),H===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(H===s.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),H===s.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){const ee=he?$r:it.getTransfer(ie);H===s.FLOAT&&(Q=s.RGBA32F),H===s.HALF_FLOAT&&(Q=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Q=ee===pt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),H===s.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(w,S){let H;return w?S===null||S===wn||S===ss?H=s.DEPTH24_STENCIL8:S===nn?H=s.DEPTH32F_STENCIL8:S===Os&&(H=s.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wn||S===ss?H=s.DEPTH_COMPONENT24:S===nn?H=s.DEPTH_COMPONENT32F:S===Os&&(H=s.DEPTH_COMPONENT16),H}function M(w,S){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tt&&w.minFilter!==Dt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function N(w){const S=new WeakRef(w);n.get(w).__ref=S,m.add(S),v.register(w,S,S)}function C(w){const S=n.get(w).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function L(w){D(w.target)}function k(w){R(w.target)}function D(w){w.removeEventListener("dispose",L),C(w),$(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&u.delete(w)}function R(w){w.removeEventListener("dispose",k),C(w),Y(w)}function B(){for(const w of m){const S=w.deref();S!==void 0&&(S.isRenderTarget===!0?R(S):D(S))}m.clear(),u.clear()}function $(w){const S=n.get(w);if(S.__webglInit===void 0)return;const H=w.source,oe=f.get(H);if(oe){const ie=oe[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(w),Object.keys(oe).length===0&&f.delete(H)}n.remove(w)}function F(w){const S=n.get(w);s.deleteTexture(S.__webglTexture);const H=w.source,oe=f.get(H);delete oe[S.__cacheKey],a.memory.textures--}function Y(w){const S=n.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();const H=w.depthTexture;if(H&&H.renderTarget===w&&D(H),w.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let he=0;he<S.__webglFramebuffer[ie].length;he++)s.deleteFramebuffer(S.__webglFramebuffer[ie][he]);else s.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)s.deleteFramebuffer(S.__webglFramebuffer[ie]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const oe=w.textures;for(let ie=0,he=oe.length;ie<he;ie++){const ve=n.get(oe[ie]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(oe[ie])}n.remove(w)}let V=0;function G(){V=0}function K(){return V}function re(w){V=w}function ce(){const w=V;return w>=i.maxTextures&&Fe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,w}function O(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function Z(w,S){const H=n.get(w);if(w.isVideoTexture&&Ye(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){const oe=w.image;if(oe===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(H,w,S);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+S)}function j(w,S){const H=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Xe(H,w,S);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+S)}function ue(w,S){const H=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Xe(H,w,S);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+S)}function te(w,S){const H=n.get(w);if(w.version>0&&H.__version!==w.version){lt(H,w,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+S)}const ae={[is]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[zr]:s.MIRRORED_REPEAT},Ae={[Tt]:s.NEAREST,[Bd]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[kr]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},ge={[_f]:s.NEVER,[Yd]:s.ALWAYS,[vf]:s.LESS,[Kd]:s.LEQUAL,[xf]:s.EQUAL,[qd]:s.GEQUAL,[Sf]:s.GREATER,[yf]:s.NOTEQUAL};function we(w,S){if(S.type===nn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Dt||S.magFilter===kr||S.magFilter===ws||S.magFilter===Mn||S.minFilter===Dt||S.minFilter===kr||S.minFilter===ws||S.minFilter===Mn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ae[S.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ae[S.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ae[S.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,Ae[S.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,Ae[S.minFilter]),S.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tt||S.minFilter!==ws&&S.minFilter!==Mn||S.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ke(w,S){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",L),N(S));const oe=S.source;let ie=f.get(oe);ie===void 0&&(ie={},f.set(oe,ie));const he=O(S);if(he!==w.__cacheKey){ie[he]===void 0&&(ie[he]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[he].usedTimes++;const ve=ie[w.__cacheKey];ve!==void 0&&(ie[w.__cacheKey].usedTimes--,ve.usedTimes===0&&F(S)),w.__cacheKey=he,w.__webglTexture=ie[he].texture}return H}function Te(w,S,H){return Math.floor(Math.floor(w/H)/S)}function ze(w,S,H,oe){const he=w.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,H,oe,S.data);else{he.sort((I,ne)=>I.start-ne.start);let ve=0;for(let I=1;I<he.length;I++){const ne=he[ve],J=he[I],me=ne.start+ne.count,de=Te(J.start,S.width,4),fe=Te(ne.start,S.width,4);J.start<=me+1&&de===fe&&Te(J.start+J.count-1,S.width,4)===de?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++ve,he[ve]=J)}he.length=ve+1;const Q=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let I=0,ne=he.length;I<ne;I++){const J=he[I],me=Math.floor(J.start/4),de=Math.ceil(J.count/4),fe=me%S.width,Ue=Math.floor(me/S.width),je=de,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,fe,Ue,je,le,H,oe,S.data)}w.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe)}}function Xe(w,S,H){let oe=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=s.TEXTURE_3D);const ie=ke(w,S),he=S.source;t.bindTexture(oe,w.__webglTexture,s.TEXTURE0+H);const ve=n.get(he);if(he.version!==ve.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const le=it.getPrimaries(it.workingColorSpace),Oe=S.colorSpace===ai?null:it.getPrimaries(S.colorSpace),Je=S.colorSpace===ai||le===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=x(S.image,!1,i.maxTextureSize);ee=Ee(S,ee);const pe=r.convert(S.format,S.colorSpace),I=r.convert(S.type);let ne=A(S.internalFormat,pe,I,S.normalized,S.colorSpace,S.isVideoTexture);we(oe,S);let J;const me=S.mipmaps,de=S.isVideoTexture!==!0,fe=ve.__version===void 0||ie===!0,Ue=he.dataReady,je=M(S,ee);if(S.isDepthTexture)ne=_(S.format===oi,S.type),fe&&(de?t.texStorage2D(s.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,ne,ee.width,ee.height,0,pe,I,null));else if(S.isDataTexture)if(me.length>0){de&&fe&&t.texStorage2D(s.TEXTURE_2D,je,ne,me[0].width,me[0].height);for(let le=0,Oe=me.length;le<Oe;le++)J=me[le],de?Ue&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,J.width,J.height,pe,I,J.data):t.texImage2D(s.TEXTURE_2D,le,ne,J.width,J.height,0,pe,I,J.data);S.generateMipmaps=!1}else de?(fe&&t.texStorage2D(s.TEXTURE_2D,je,ne,ee.width,ee.height),Ue&&ze(S,ee,pe,I)):t.texImage2D(s.TEXTURE_2D,0,ne,ee.width,ee.height,0,pe,I,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,ne,me[0].width,me[0].height,ee.depth);for(let le=0,Oe=me.length;le<Oe;le++)if(J=me[le],S.format!==hn)if(pe!==null)if(de){if(Ue)if(S.layerUpdates.size>0){const Je=qc(J.width,J.height,S.format,S.type);for(const Se of S.layerUpdates){const ft=J.data.subarray(Se*Je/J.data.BYTES_PER_ELEMENT,(Se+1)*Je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Se,J.width,J.height,1,pe,ft)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,pe,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,ne,J.width,J.height,ee.depth,0,J.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,pe,I,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,ne,J.width,J.height,ee.depth,0,pe,I,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{de&&fe&&t.texStorage2D(s.TEXTURE_2D,je,ne,me[0].width,me[0].height);for(let le=0,Oe=me.length;le<Oe;le++)J=me[le],S.format!==hn?pe!==null?de?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,J.width,J.height,pe,J.data):t.compressedTexImage2D(s.TEXTURE_2D,le,ne,J.width,J.height,0,J.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ue&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,J.width,J.height,pe,I,J.data):t.texImage2D(s.TEXTURE_2D,le,ne,J.width,J.height,0,pe,I,J.data)}else if(S.isDataArrayTexture)if(de){if(fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,ne,ee.width,ee.height,ee.depth),Ue)if(S.layerUpdates.size>0){const le=qc(ee.width,ee.height,S.format,S.type);for(const Oe of S.layerUpdates){const Je=ee.data.subarray(Oe*le/ee.data.BYTES_PER_ELEMENT,(Oe+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Oe,ee.width,ee.height,1,pe,I,Je)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,I,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,pe,I,ee.data);else if(S.isData3DTexture)de?(fe&&t.texStorage3D(s.TEXTURE_3D,je,ne,ee.width,ee.height,ee.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,I,ee.data)):t.texImage3D(s.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,pe,I,ee.data);else if(S.isFramebufferTexture){if(fe)if(de)t.texStorage2D(s.TEXTURE_2D,je,ne,ee.width,ee.height);else{let le=ee.width,Oe=ee.height;for(let Je=0;Je<je;Je++)t.texImage2D(s.TEXTURE_2D,Je,ne,le,Oe,0,pe,I,null),le>>=1,Oe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ee.parentNode!==le){le.appendChild(ee),u.add(S),le.onpaint=Oe=>{const Je=Oe.changedElements;for(const Se of u)Je.includes(Se.image)&&(Se.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{const Je=s.RGBA,Se=s.RGBA,ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Je,Se,ft,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(me.length>0){if(de&&fe){const le=Ie(me[0]);t.texStorage2D(s.TEXTURE_2D,je,ne,le.width,le.height)}for(let le=0,Oe=me.length;le<Oe;le++)J=me[le],de?Ue&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,pe,I,J):t.texImage2D(s.TEXTURE_2D,le,ne,pe,I,J);S.generateMipmaps=!1}else if(de){if(fe){const le=Ie(ee);t.texStorage2D(s.TEXTURE_2D,je,ne,le.width,le.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,I,ee)}else t.texImage2D(s.TEXTURE_2D,0,ne,pe,I,ee);T(S)&&S.mipmapsAutoUpdate===!0&&y(oe),ve.__version=he.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function lt(w,S,H){if(S.image.length!==6)return;const oe=ke(w,S),ie=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+H);const he=n.get(ie);if(ie.version!==he.__version||oe===!0){t.activeTexture(s.TEXTURE0+H);const ve=it.getPrimaries(it.workingColorSpace),Q=S.colorSpace===ai?null:it.getPrimaries(S.colorSpace),ee=S.colorSpace===ai||ve===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!pe&&!I?ne[Se]=x(S.image[Se],!0,i.maxCubemapSize):ne[Se]=I?S.image[Se].image:S.image[Se],ne[Se]=Ee(S,ne[Se]);const J=ne[0],me=r.convert(S.format,S.colorSpace),de=r.convert(S.type);let fe=A(S.internalFormat,me,de,S.normalized,S.colorSpace);const Ue=S.isVideoTexture!==!0,je=he.__version===void 0||oe===!0,le=ie.dataReady;let Oe=M(S,J);we(s.TEXTURE_CUBE_MAP,S);let Je;if(S.isDepthTexture){if(fe=_(S.format===oi,S.type),je)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,J.width,J.height,0,me,de,null)}else if(pe){Ue&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,fe,J.width,J.height);for(let Se=0;Se<6;Se++){Je=ne[Se].mipmaps;for(let ft=0;ft<Je.length;ft++){const Ct=Je[ft];S.format!==hn?me!==null?Ue?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,Ct.width,Ct.height,me,Ct.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,fe,Ct.width,Ct.height,0,Ct.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,Ct.width,Ct.height,me,de,Ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,fe,Ct.width,Ct.height,0,me,de,Ct.data)}}}else{if(Je=S.mipmaps,Ue&&je){Je.length>0&&Oe++;const Se=Ie(ne[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,fe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(I){Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,me,de,ne[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,ne[Se].width,ne[Se].height,0,me,de,ne[Se].data);for(let ft=0;ft<Je.length;ft++){const Xn=Je[ft].image[Se].image;Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,Xn.width,Xn.height,me,de,Xn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,fe,Xn.width,Xn.height,0,me,de,Xn.data)}}else{Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,de,ne[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,me,de,ne[Se]);for(let ft=0;ft<Je.length;ft++){const Ct=Je[ft];Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,me,de,Ct.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,fe,me,de,Ct.image[Se])}}}T(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),he.__version=ie.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Be(w,S,H,oe,ie,he){const ve=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),ee=A(H.internalFormat,ve,Q,H.normalized,H.colorSpace),pe=n.get(S),I=n.get(H);if(I.__renderTarget=S,!pe.__hasExternalTextures){const ne=Math.max(1,S.width>>he),J=Math.max(1,S.height>>he);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,ne,J,S.depth,0,ve,Q,null):t.texImage2D(ie,he,ee,ne,J,0,ve,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),se(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ie,I.__webglTexture,0,We(S)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ie,I.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(w,S,H){if(s.bindRenderbuffer(s.RENDERBUFFER,w),S.depthBuffer){const oe=S.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,he=_(S.stencilBuffer,ie),ve=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;se(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(S),he,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(S),he,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,he,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,w)}else{const oe=S.textures;for(let ie=0;ie<oe.length;ie++){const he=oe[ie],ve=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),ee=A(he.internalFormat,ve,Q,he.normalized,he.colorSpace);se(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(S),ee,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(S),ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ee,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ke(w,S,H){const oe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(S.depthTexture);ie.__renderTarget=S;const he=oe?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||he.width!==S.width||he.height!==S.height)&&(he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0),oe?te(S.depthTexture,0):Z(S.depthTexture,0);const ve=ie.__webglTexture,Q=We(S),ee=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,pe=S.depthTexture.format===oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ci)se(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ee,ve,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,pe,ee,ve,0);else if(S.depthTexture.format===oi)se(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ee,ve,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,pe,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(w){const S=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const oe=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),oe){const ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=oe}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)Ke(S.__webglFramebuffer[oe],w,oe);else w.texture.mipmaps.length>0?Ke(S.__webglFramebuffer[0],w,0):Ke(S.__webglFramebuffer,w,0);else if(H){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]===void 0)S.__webglDepthbuffer[oe]=s.createRenderbuffer(),$e(S.__webglDepthbuffer[oe],w,!1);else{const ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,he)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),$e(S.__webglDepthbuffer,w,!1);else{const ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(w,S,H){const oe=n.get(w);S!==void 0&&Be(oe.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&He(w)}function be(w){const S=w.texture,H=n.get(w),oe=n.get(S);w.addEventListener("dispose",k),N(w);const ie=w.textures,he=w.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=S.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let ee=0;ee<S.mipmaps.length;ee++)H.__webglFramebuffer[Q][ee]=s.createFramebuffer()}else H.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)H.__webglFramebuffer[Q]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ve)for(let Q=0,ee=ie.length;Q<ee;Q++){const pe=n.get(ie[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&se(w)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){const ee=ie[Q];H.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const pe=r.convert(ee.format,ee.colorSpace),I=r.convert(ee.type),ne=A(ee.internalFormat,pe,I,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),J=We(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ne,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),we(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)Be(H.__webglFramebuffer[Q][ee],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Be(H.__webglFramebuffer[Q],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,ee=ie.length;Q<ee;Q++){const pe=ie[Q],I=n.get(pe);let ne=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,I.__webglTexture),we(ne,pe),Be(H.__webglFramebuffer,w,pe,s.COLOR_ATTACHMENT0+Q,ne,0),T(pe)&&y(ne)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),we(Q,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)Be(H.__webglFramebuffer[ee],w,S,s.COLOR_ATTACHMENT0,Q,ee);else Be(H.__webglFramebuffer,w,S,s.COLOR_ATTACHMENT0,Q,0);T(S)?y(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&He(w)}function P(w){const S=w.textures;for(let H=0,oe=S.length;H<oe;H++){const ie=S[H];if(T(ie)&&ie.mipmapsAutoUpdate===!0){const he=E(w),ve=n.get(ie).__webglTexture;t.bindTexture(he,ve),y(he),t.unbindTexture()}}}const De=[];function Re(w){if(w.samples>0){if(se(w)===!1){const S=w.textures,H=w.width,oe=w.height;let ie=s.COLOR_BUFFER_BIT;const he=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(w),Q=S.length>1;if(Q)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const I=n.get(S[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,H,oe,0,0,H,oe,ie,s.NEAREST),l===!0&&(De.length=0,De.push(s.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&De.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const I=n.get(S[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,I,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const S=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function We(w){return Math.min(i.maxSamples,w.samples)}function se(w){const S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(w){const S=a.render.frame;d.get(w)!==S&&(d.set(w,S),w.update())}function Ee(w,S){const H=w.colorSpace,oe=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Qt&&H!==ai&&(it.getTransfer(H)===pt?(oe!==hn||ie!==Jt)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),S}function Ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=re,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=ue,this.setTextureCube=te,this.rebindTextures=nt,this.setupRenderTarget=be,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=se,this.dispose=B}function zv(s,e){function t(n,i=ai){let r;const a=it.getTransfer(i);if(n===Jt)return s.UNSIGNED_BYTE;if(n===sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gd)return s.BYTE;if(n===Hd)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===il)return s.INT;if(n===wn)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===Wd)return s.ALPHA;if(n===Xd)return s.RGB;if(n===hn)return s.RGBA;if(n===ci)return s.DEPTH_COMPONENT;if(n===oi)return s.DEPTH_STENCIL;if(n===al)return s.RED;if(n===ol)return s.RED_INTEGER;if(n===bi)return s.RG;if(n===ll)return s.RG_INTEGER;if(n===cl)return s.RGBA_INTEGER;if(n===Dr||n===Ur||n===Fr||n===Or)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===ho||n===fo||n===po||n===mo||n===Vr||n===go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===ho)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===vo||n===xo||n===So||n===yo||n===Mo||n===bo||n===Eo||n===To||n===Ao||n===wo||n===Co||n===Ro||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Io||n===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Do||n===Wr||n===Uo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ei({vertexShader:Vv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends ui{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Xv,p={},x=t.getContextAttributes();let T=null,y=null;const E=[],A=[],_=new rt;let M=null,N=null;const C=new Xt;C.viewport=new _t;const L=new Xt;L.viewport=new _t;const k=[C,L],D=new $p;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Z=E[O];return Z===void 0&&(Z=new Aa,E[O]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(O){let Z=E[O];return Z===void 0&&(Z=new Aa,E[O]=Z),Z.getGripSpace()},this.getHand=function(O){let Z=E[O];return Z===void 0&&(Z=new Aa,E[O]=Z),Z.getHandSpace()};function $(O){const Z=A.indexOf(O.inputSource);if(Z===-1)return;const j=E[Z];j!==void 0&&(j.update(O.inputSource,O.frame,c||a),j.dispatchEvent({type:O.type,data:O.inputSource}))}function F(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",Y);for(let O=0;O<E.length;O++){const Z=A[O];Z!==null&&(A[O]=null,E[O].disconnect(Z))}R=null,B=null,g.reset();for(const O in p)delete p[O];if(e.setRenderTarget(T),f=null,h=null,u=null,i=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),N!==null){const O=N.camera;O.fov=N.fov,O.zoom=N.zoom,O.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",F),i.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ue=null,te=null;x.depth&&(te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=x.stencil?oi:ci,ue=x.stencil?ss:wn);const ae={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ae),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new En(h.textureWidth,h.textureHeight,{format:hn,type:Jt,depthTexture:new as(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new En(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(O){for(let Z=0;Z<O.removed.length;Z++){const j=O.removed[Z],ue=A.indexOf(j);ue>=0&&(A[ue]=null,E[ue].disconnect(j))}for(let Z=0;Z<O.added.length;Z++){const j=O.added[Z];let ue=A.indexOf(j);if(ue===-1){for(let ae=0;ae<E.length;ae++)if(ae>=A.length){A.push(j),ue=ae;break}else if(A[ae]===null){A[ae]=j,ue=ae;break}if(ue===-1)break}const te=E[ue];te&&te.connect(j)}}function V(O,Z){Z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let Z=O.near,j=O.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(j=g.depthFar)),D.near=L.near=C.near=Z,D.far=L.far=C.far=j,(R!==D.near||B!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,B=D.far),D.layers.mask=O.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const ue=O.parent,te=D.cameras;V(D,ue);for(let ae=0;ae<te.length;ae++)V(te[ae],ue);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&O.isPerspectiveCamera&&(N={camera:O,fov:O.fov,zoom:O.zoom}),G(O,D,ue)};function G(O,Z,j){j===null?O.matrix.copy(Z.matrixWorld):(O.matrix.copy(j.matrixWorld),O.matrix.invert(),O.matrix.multiply(Z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=rs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(O){return p[O]};let K=null;function re(O,Z){if(d=Z.getViewerPose(c||a),m=Z,d!==null){const j=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;j.length!==D.cameras.length&&(D.cameras.length=0,ue=!0);for(let ge=0;ge<j.length;ge++){const we=j[ge];let ke=null;if(f!==null)ke=f.getViewport(we);else{const ze=u.getViewSubImage(h,we);ke=ze.viewport,ge===0&&(e.setRenderTargetTextures(y,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(y))}let Te=k[ge];Te===void 0&&(Te=new Xt,Te.layers.enable(ge),Te.viewport=new _t,k[ge]=Te),Te.matrix.fromArray(we.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(we.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ke.x,ke.y,ke.width,ke.height),ge===0&&(D.matrix.copy(Te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ue===!0&&D.cameras.push(Te)}const te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const ge=u.getDepthInformation(j[0]);ge&&ge.isValid&&ge.texture&&g.init(ge,i.renderState)}if(te&&te.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ge=0;ge<j.length;ge++){const we=j[ge].camera;if(we){let ke=p[we];ke||(ke=new du,p[we]=ke);const Te=u.getCameraImage(we);ke.sourceTexture=Te}}}}for(let j=0;j<E.length;j++){const ue=A[j],te=E[j];ue!==null&&te!==void 0&&te.update(ue,Z,c||a)}K&&K(O,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}const ce=new xu;ce.setAnimationLoop(re),this.setAnimationLoop=function(O){K=O},this.dispose=function(){}}}const Kv=new Qe,Ru=new Ze;Ru.set(-1,0,0,0,1,0,0,0,1);function qv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,uu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$t&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$t&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),T=x.envMap,y=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ru),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=T*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yv(s,e,t,n){let i={},r={};function a(x,T){const y=T.program;n.uniformBlockBinding(x,y,i[x.id])}function o(x,T){let y=i[x.id];y===void 0&&(m(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",g));const E=T.program;n.updateUBOMapping(x,E);const A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){const T=s.createBuffer(),y=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(x){const T=i[x.id],y=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let A=0,_=y.length;A<_;A++){const M=y[A];if(Array.isArray(M))for(let N=0,C=M.length;N<C;N++)d(M[N],A,N,E);else d(M,A,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,T,y,E){if(h(x,T,y,E)===!0){const A=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let N=0;N<_.length;N++){const C=_[N],L=v(C,!0);u(C,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,x.__data)}}function u(x,T,y){typeof x=="number"||typeof x=="boolean"?T[y]=x:x.isMatrix3?(T[y]=x.elements[0],T[y+1]=x.elements[1],T[y+2]=x.elements[2],T[y+3]=0,T[y+4]=x.elements[3],T[y+5]=x.elements[4],T[y+6]=x.elements[5],T[y+7]=0,T[y+8]=x.elements[6],T[y+9]=x.elements[7],T[y+10]=x.elements[8],T[y+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-y),y):x.toArray(T,y)}function h(x,T,y,E){const A=x.value,_=T+"_"+y;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);const M=E[_];let N=!1;for(let C=0;C<A.length;C++)f(A[C],M,C)===!0&&(N=!0);return N}return f(A,E,_)}function f(x,T,y){if(T[y]===void 0)return typeof x=="number"||typeof x=="boolean"?T[y]=x:ArrayBuffer.isView(x)?T[y]=x.slice():T[y]=x.clone(),!0;{const E=T[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return T[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){const T=x.uniforms;let y=0;const E=16;for(let _=0,M=T.length;_<M;_++){const N=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,L=N.length;C<L;C++){const k=N[C],D=Array.isArray(k.value)?k.value:[k.value],R=Array.isArray(T[_])||Array.isArray(k.value);let B=y;for(let F=0,Y=D.length;F<Y;F++){const V=D[F],G=v(V,R),K=y%E,re=K%G.boundary,ce=K+re;y+=re,ce!==0&&E-ce<G.storage&&(y+=E-ce),F===0&&(B=y),y+=G.storage}const $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((y-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}const A=y%E;return A>0&&(y+=E-A),x.__size=y,x.__cache={},this}function v(x,T){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){const T=x.target;T.removeEventListener("dispose",g),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:p}}const Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vn=null;function Jv(){return vn===null&&(vn=new xl(Zv,16,16,bi,Cn),vn.name="DFG_LUT",vn.minFilter=Dt,vn.magFilter=Dt,vn.wrapS=yn,vn.wrapT=yn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}class Lu{constructor(e={}){const{canvas:t=Ef(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Jt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,g=new Set([cl,ll,ol]),p=new Set([Jt,wn,Os,ss,sl,rl]),x=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,A=null;const _=[],M=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,k=null,D=null,R=null,B=null;this._outputColorSpace=kt;let $=0,F=0,Y=null,V=-1,G=null;const K=new _t,re=new _t;let ce=null;const O=new Ge(0);let Z=0,j=t.width,ue=t.height,te=1,ae=null,Ae=null;const ge=new _t(0,0,j,ue),we=new _t(0,0,j,ue);let ke=!1;const Te=new Vs,ze=new yl;let Xe=!1,lt=!1;const Be=new Qe,$e=new z,Ke=new _t,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function be(){return Y===null?te:1}let P=n;function De(b,U){return t.getContext(b,U)}let Re,We,se,Ye,Ee,Ie,w,S,H,oe,ie,he,ve,Q,ee,pe,I,ne,J,me,de,fe,Ue;try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nl}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Se,!1),P===null){const U="webgl2";if(P=De(U,b),P===null)throw De(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ve("WebGLRenderer: "+b.message),b}function je(){Re=new t0(P),Re.init(),de=new zv(P,Re),We=new W_(P,Re,e,de),se=new Gv(P,Re),We.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),D=P.createFramebuffer(),R=P.createFramebuffer(),B=P.createFramebuffer(),Ye=new s0(P),Ee=new Av,Ie=new Hv(P,Re,se,Ee,We,de,Ye),w=new e0(C),S=new am(P),fe=new z_(P,S),H=new n0(P,S,Ye,fe),oe=new a0(P,H,S,fe,Ye),ne=new r0(P,We,Ie),ee=new X_(Ee),ie=new Tv(C,w,Re,We,fe,ee),he=new qv(C,Ee),ve=new Cv,Q=new kv(Re),I=new H_(C,w,se,oe,m,l),pe=new Bv(C,oe,We),Ue=new Yv(P,Ye,We,se),J=new V_(P,Re,Ye),me=new i0(P,Re,Ye),Ye.programs=ie.programs,C.capabilities=We,C.extensions=Re,C.properties=Ee,C.renderLists=ve,C.shadowMap=pe,C.state=se,C.info=Ye}v!==Jt&&(N=new l0(v,t.width,t.height,o,i,r));const le=new $v(C,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=Re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(b){b!==void 0&&(te=b,this.setSize(j,ue,!1))},this.getSize=function(b){return b.set(j,ue)},this.setSize=function(b,U,q=!0){if(le.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,ue=U,t.width=Math.floor(b*te),t.height=Math.floor(U*te),q===!0&&(t.style.width=b+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(j*te,ue*te).floor()},this.setDrawingBufferSize=function(b,U,q){j=b,ue=U,te=q,t.width=Math.floor(b*q),t.height=Math.floor(U*q),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(v===Jt){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,U,q,W){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,U,q,W),se.viewport(K.copy(ge).multiplyScalar(be()).round())},this.getScissor=function(b){return b.copy(we)},this.setScissor=function(b,U,q,W){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,U,q,W),se.scissor(re.copy(we).multiplyScalar(be()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(b){se.setScissorTest(ke=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){Ae=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,q=!0){let W=0;if(b){let X=!1;if(Y!==null){const xe=Y.texture.format;X=g.has(xe)}if(X){const xe=Y.texture.type,Ce=p.has(xe),_e=I.getClearColor(),Me=I.getClearAlpha(),Ne=_e.r,qe=_e.g,at=_e.b;Ce?(x[0]=Ne,x[1]=qe,x[2]=at,x[3]=Me,P.clearBufferuiv(P.COLOR,0,x)):(T[0]=Ne,T[1]=qe,T[2]=at,T[3]=Me,P.clearBufferiv(P.COLOR,0,T))}else W|=P.COLOR_BUFFER_BIT}U&&(W|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I.dispose(),ve.dispose(),Q.dispose(),Ie.dispose(),Ee.dispose(),w.dispose(),oe.dispose(),H.dispose(),fe.dispose(),Ue.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",Bl),le.removeEventListener("sessionend",Gl),hi.stop()};function Oe(b){b.preventDefault(),Kr("WebGLRenderer: Context Lost."),L=!0}function Je(){Kr("WebGLRenderer: Context Restored."),L=!1;const b=Ye.autoReset,U=pe.enabled,q=pe.autoUpdate,W=pe.needsUpdate,X=pe.type;je(),Ye.autoReset=b,pe.enabled=U,pe.autoUpdate=q,pe.needsUpdate=W,pe.type=X}function Se(b){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const U=b.target;U.removeEventListener("dispose",ft),Ct(U)}function Ct(b){Xn(b),Ee.remove(b)}function Xn(b){const U=Ee.get(b).programs;U!==void 0&&(U.forEach(function(q){ie.releaseProgram(q)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,q,W,X,xe){U===null&&(U=He);const Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=Zu(b,U,q,W,X);se.setMaterial(W,Ce);let Me=q.index,Ne=1;if(W.wireframe===!0){if(Me=H.getWireframeAttribute(q),Me===void 0)return;Ne=2}const qe=q.drawRange,at=q.attributes.position;let Le=qe.start*Ne,ot=(qe.start+qe.count)*Ne;xe!==null&&(Le=Math.max(Le,xe.start*Ne),ot=Math.min(ot,(xe.start+xe.count)*Ne)),Me!==null?(Le=Math.max(Le,0),ot=Math.min(ot,Me.count)):at!=null&&(Le=Math.max(Le,0),ot=Math.min(ot,at.count));const Mt=ot-Le;if(Mt<0||Mt===1/0)return;fe.setup(X,W,_e,q,Me);let gt,mt=J;if(Me!==null&&(gt=S.get(Me),mt=me,mt.setIndex(gt)),X.isMesh)W.wireframe===!0?(se.setLineWidth(W.wireframeLinewidth*be()),mt.setMode(P.LINES)):mt.setMode(P.TRIANGLES);else if(X.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),se.setLineWidth(Ut*be()),X.isLineSegments?mt.setMode(P.LINES):X.isLineLoop?mt.setMode(P.LINE_LOOP):mt.setMode(P.LINE_STRIP)}else X.isPoints?mt.setMode(P.POINTS):X.isSprite&&mt.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ut=X._multiDrawStarts,Pe=X._multiDrawCounts,Ht=X._multiDrawCount,dt=Me?S.get(Me).bytesPerElement:1,fi=Ee.get(W).currentProgram.getUniforms();for(let Ft=0;Ft<Ht;Ft++)fi.setValue(P,"_gl_DrawID",Ft),mt.render(Ut[Ft]/dt,Pe[Ft])}else if(X.isInstancedMesh)mt.renderInstances(Le,Mt,X.count);else if(q.isInstancedBufferGeometry){const Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,Ut);mt.renderInstances(Le,Mt,Pe)}else mt.render(Le,Mt)};function Ol(b,U,q,W){k!==null&&b.isNodeMaterial&&k.setObject(W,b),Xe===!0&&ee.setState(b,q,!1),b.transparent===!0&&b.side===Zt&&b.forceSinglePass===!1?(b.side=$t,b.needsUpdate=!0,fs(b,U,W),b.side=li,b.needsUpdate=!0,fs(b,U,W),b.side=Zt):fs(b,U,W)}this.compile=function(b,U,q=null){q===null&&(q=b),k!==null&&k.renderStart(b,U,q),A=Q.get(q),A.init(U),M.push(A),q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),b!==q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),lt=this.localClippingEnabled,Xe=ee.init(this.clippingPlanes,lt),Xe===!0&&ee.setGlobalState(this.clippingPlanes,U),k!==null&&pe.render(A.state.shadowsArray,q,U);const W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const xe=X.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){const _e=xe[Ce];Ol(_e,q,U,X),W.add(_e)}else Ol(xe,q,U,X),W.add(xe)}),A=M.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(b,U,q=null){const W=this.compile(b,U,q);return new Promise(X=>{function xe(){if(W.forEach(function(Ce){const Me=Ee.get(Ce).currentProgram;(Me===void 0||Me.isReady())&&W.delete(Ce)}),W.size===0){X(b);return}setTimeout(xe,10)}Re.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ma=null;function qu(b){ma&&ma(b)}function Bl(){hi.stop()}function Gl(){hi.start()}const hi=new xu;hi.setAnimationLoop(qu),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(b){ma=b,le.setAnimationLoop(b),b===null?hi.stop():hi.start()},le.addEventListener("sessionstart",Bl),le.addEventListener("sessionend",Gl),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(b,U);const q=le.enabled===!0&&le.isPresenting===!0,W=N!==null&&(Y===null||q)&&N.begin(C,Y);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,U,Y),A=Q.get(b,M.length),A.init(U),A.state.textureUnits=Ie.getTextureUnits(),M.push(A),Be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ze.setFromArrayCamera(U):Te.setFromProjectionMatrix(Be,fn,U.reversedDepth),lt=this.localClippingEnabled,Xe=ee.init(this.clippingPlanes,lt),E=ve.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&ga(Ce,U,-1/0,C.sortObjects)}ga(b,U,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(ae,Ae),nt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,nt&&I.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&ee.beginShadows();const X=A.state.shadowsArray;if(pe.render(X,b,U),Xe===!0&&ee.endShadows(),(W&&N.hasRenderPass())===!1){const Ce=E.opaque,_e=E.transmissive;if(A.setupLights(),U.isArrayCamera){const Me=U.cameras;if(_e.length>0)for(let Ne=0,qe=Me.length;Ne<qe;Ne++){const at=Me[Ne];zl(Ce,_e,b,at)}nt&&I.render(b);for(let Ne=0,qe=Me.length;Ne<qe;Ne++){const at=Me[Ne];Hl(E,b,at,at.viewport)}}else _e.length>0&&zl(Ce,_e,b,U),nt&&I.render(b),Hl(E,b,U)}Y!==null&&F===0&&(Ie.updateMultisampleRenderTarget(Y),Ie.updateRenderTargetMipmap(Y)),W&&N.end(C),b.isScene===!0&&b.onAfterRender(C,b,U),fe.resetDefaultState(),V=-1,G=null,M.pop(),M.length>0?(A=M[M.length-1],Ie.setTextureUnits(A.state.textureUnits),Xe===!0&&ee.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function ga(b,U,q,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Ce=U.isArrayCamera?ze:Te;if(!b.frustumCulled||b.intersectsFrustum(Ce)){W&&Ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Be);const _e=oe.update(b),Me=b.material;Me.visible&&E.push(b,_e,Me,q,Ke.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){const Ce=U.isArrayCamera?ze:Te;if(!b.frustumCulled||b.intersectsFrustum(Ce)){const _e=oe.update(b),Me=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ke.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ke.copy(_e.boundingSphere.center)),Ke.applyMatrix4(b.matrixWorld).applyMatrix4(Be)),Array.isArray(Me)){const Ne=_e.groups;for(let qe=0,at=Ne.length;qe<at;qe++){const Le=Ne[qe],ot=Me[Le.materialIndex];ot&&ot.visible&&E.push(b,_e,ot,q,Ke.z,Le,U)}}else Me.visible&&E.push(b,_e,Me,q,Ke.z,null,U)}}}const xe=b.children;for(let Ce=0,_e=xe.length;Ce<_e;Ce++)ga(xe[Ce],U,q,W)}function Hl(b,U,q,W){const{opaque:X,transmissive:xe,transparent:Ce}=b;A.setupLightsView(q),Xe===!0&&ee.setGlobalState(C.clippingPlanes,q),W&&se.viewport(K.copy(W)),X.length>0&&Zs(X,U,q),xe.length>0&&Zs(xe,U,q),Ce.length>0&&Zs(Ce,U,q),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function zl(b,U,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){const Le=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new En(1,1,{generateMipmaps:!0,type:Le?Cn:Jt,minFilter:Mn,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const xe=A.state.transmissionRenderTarget[W.id],Ce=W.viewport||K;xe.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),Me=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(O),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),nt&&I.render(q);const qe=C.toneMapping;C.toneMapping=Hn;const at=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),Xe===!0&&ee.setGlobalState(C.clippingPlanes,W),Zs(b,q,W),Ie.updateMultisampleRenderTarget(xe),Ie.updateRenderTargetMipmap(xe),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ot=0,Mt=U.length;ot<Mt;ot++){const gt=U[ot],{object:mt,geometry:Ut,material:Pe,group:Ht}=gt;if(Pe.side===Zt&&mt.layers.test(W.layers)){const dt=Pe.side;Pe.side=$t,Pe.needsUpdate=!0,Vl(mt,q,W,Ut,Pe,Ht),Pe.side=dt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(Ie.updateMultisampleRenderTarget(xe),Ie.updateRenderTargetMipmap(xe))}C.setRenderTarget(_e,Me,Ne),C.setClearColor(O,Z),at!==void 0&&(W.viewport=at),C.toneMapping=qe}function Zs(b,U,q){const W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,xe=b.length;X<xe;X++){const Ce=b[X],{object:_e,geometry:Me,group:Ne}=Ce;let qe=Ce.material;qe.allowOverride===!0&&W!==null&&(qe=W),_e.layers.test(q.layers)&&Vl(_e,U,q,Me,qe,Ne)}}function Vl(b,U,q,W,X,xe){k!==null&&X.isNodeMaterial&&k.setObject(b,X),b.onBeforeRender(C,U,q,W,X,xe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(C,U,q,W,b,xe),X.transparent===!0&&X.side===Zt&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,C.renderBufferDirect(q,U,W,X,b,xe),X.side=li,X.needsUpdate=!0,C.renderBufferDirect(q,U,W,X,b,xe),X.side=Zt):C.renderBufferDirect(q,U,W,X,b,xe),b.onAfterRender(C,U,q,W,X,xe)}function Wl(b){let U=0;for(const q of b)q.texture!==null&&U++;return U}function fs(b,U,q){U.isScene!==!0&&(U=He);const W=Ee.get(b),X=A.state.lights,xe=A.state.shadowsArray,Ce=X.state.version,_e=ie.getParameters(b,X.state,xe,U,q,A.state.lightProbeGridArray),Me=ie.getProgramCacheKey(_e);let Ne=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;const qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=w.get(b.envMap||W.environment,qe),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",ft),Ne=new Map,W.programs=Ne,W.programVariants=new Map);let at=Ne.get(Me);if(at!==void 0){if(W.currentProgram===at&&W.lightsStateVersion===Ce)return $l(b,_e),at}else _e.uniforms=ie.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,q,_e),b.onBeforeCompile(_e,C),at=ie.acquireProgram(_e,Me),Ne.set(Me,at),W.uniforms=_e.uniforms;const Le=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=ee.uniform),$l(b,_e),W.needsLights=Qu(b),W.lightsStateVersion=Ce,W.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Wl(A.state.lightProbeGridArray),W.currentProgram=at,W.uniformsList=null,at}function Yu(b,U,q,W,X){const xe=Ee.get(b),Ce=xe.currentProgram.id+","+W+","+X;let _e=xe.programVariants.get(Ce);return _e===void 0?(_e=fs(b,U,q),xe.programVariants.set(Ce,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=X),_e}function Xl(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Br.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function $l(b,U){const q=Ee.get(b);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Zu(b,U,q,W,X){U.isScene!==!0&&(U=He),Ie.resetTextureUnits();const xe=U.fog,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,_e=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:it.workingColorSpace,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=w.get(W.envMap||Ce,Me),qe=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,at=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color;let gt=Hn;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(gt=C.toneMapping);const mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ut=mt!==void 0?mt.length:0,Pe=Ee.get(W),Ht=A.state.lights;if(Xe===!0&&(lt===!0||b!==G)){const xt=b===G&&W.id===V;ee.setState(W,b,xt)}let dt=!1,fi=!1;W.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Ht.state.version||X.isBatchedMesh&&Pe.batching===!1||!X.isBatchedMesh&&Pe.batching===!0||X.isBatchedMesh&&Pe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pe.instancing===!1||!X.isInstancedMesh&&Pe.instancing===!0||X.isSkinnedMesh&&Pe.skinning===!1||!X.isSkinnedMesh&&Pe.skinning===!0||X.isInstancedMesh&&Pe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pe.instancingMorph===!1&&X.morphTexture!==null||Pe.envMap!==Ne||W.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==at||Pe.morphTargets!==Le||Pe.morphNormals!==ot||Pe.morphColors!==Mt||Pe.morphTargetsCount!==Ut||Pe.numLightProbeGrids!==Wl(A.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==gt)&&(fi=!0):(dt=!0,Pe.__version=W.version);let Ft=Pe.currentProgram;(dt===!0||fi===!0)&&(Ft=fi===!0?Yu(W,U,X,_e,gt):fs(W,U,X),k&&W.isNodeMaterial&&k.onUpdateProgram(W,Ft,Pe));let Js=!1,$n=!1,pi=!1;const ct=Ft.getUniforms(),It=Pe.uniforms;if(se.useProgram(Ft.program)&&(Js=!0,$n=!0,pi=!0),W.id!==V&&(V=W.id,$n=!0),Js||G!==b){se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ct.setValue(P,"projectionMatrix",b.projectionMatrix),ct.setValue(P,"viewMatrix",b.matrixWorldInverse);const Rt=ct.map.cameraPosition;Rt!==void 0&&Rt.setValue(P,$e.setFromMatrixPosition(b.matrixWorld)),We.logarithmicDepthBuffer&&ct.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ct.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),G!==b&&(G=b,$n=!0,pi=!0)}if(Pe.needsLights&&(Ht.state.sunShadowMap.length>0&&ct.setValue(P,"sunShadowMap",Ht.state.sunShadowMap,Ie),Ht.state.directionalShadowMap.length>0&&ct.setValue(P,"directionalShadowMap",Ht.state.directionalShadowMap,Ie),Ht.state.spotShadowMap.length>0&&ct.setValue(P,"spotShadowMap",Ht.state.spotShadowMap,Ie),Ht.state.pointShadowMap.length>0&&ct.setValue(P,"pointShadowMap",Ht.state.pointShadowMap,Ie)),X.isSkinnedMesh){ct.setOptional(P,X,"bindMatrix"),ct.setOptional(P,X,"bindMatrixInverse");const xt=X.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ct.setValue(P,"boneTexture",xt.boneTexture,Ie))}X.isBatchedMesh&&(ct.setOptional(P,X,"batchingTexture"),ct.setValue(P,"batchingTexture",X._matricesTexture,Ie),ct.setOptional(P,X,"batchingIdTexture"),ct.setValue(P,"batchingIdTexture",X._indirectTexture,Ie),ct.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(P,"batchingColorTexture",X._colorsTexture,Ie));const an=q.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ne.update(X,q,Ft),($n||Pe.receiveShadow!==X.receiveShadow)&&(Pe.receiveShadow=X.receiveShadow,ct.setValue(P,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(It.envMapIntensity.value=U.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=Jv()),$n){if(ct.setValue(P,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&Ju(It,pi),xe&&W.fog===!0&&he.refreshFogUniforms(It,xe),he.refreshMaterialUniforms(It,W,te,ue,A.state.transmissionRenderTarget[b.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const xt=y;let Rt=0;for(const Pn of A.state.lightProbeGridArray)Pn.texture!==null&&(xt.textures[Rt]=Pn.texture,xt.min[Rt]=Pn.boundingBox.min,xt.max[Rt]=Pn.boundingBox.max,xt.resolution[Rt]=Pn.resolution,Rt++);for(const Pn in xt)xt[Pn].length=Rt;It.probesSH.value=xt.textures,It.probesMin.value=xt.min,It.probesMax.value=xt.max,It.probesResolution.value=xt.resolution}Br.upload(P,Xl(Pe),It,Ie)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Br.upload(P,Xl(Pe),It,Ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ct.setValue(P,"center",X.center),ct.setValue(P,"modelViewMatrix",X.modelViewMatrix),ct.setValue(P,"normalMatrix",X.normalMatrix),ct.setValue(P,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const xt=W.uniformsGroups;for(let Rt=0,Pn=xt.length;Rt<Pn;Rt++){const ql=xt[Rt];Ue.update(ql,Ft),Ue.bind(ql,Ft)}}return Ft}function Ju(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Qu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,U,q){const W=Ee.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ee.get(b.texture).__webglTexture=U,Ee.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){const q=Ee.get(b);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,q=0){Y=b,$=U,F=q;let W=null,X=!1,xe=!1;if(b){const _e=Ee.get(b);if(_e.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(P.FRAMEBUFFER,_e.__webglFramebuffer),K.copy(b.viewport),re.copy(b.scissor),ce=b.scissorTest,se.viewport(K),se.scissor(re),se.setScissorTest(ce),V=-1;return}else if(_e.__webglFramebuffer===void 0)Ie.setupRenderTarget(b);else if(_e.__hasExternalTextures)Ie.rebindTextures(b,Ee.get(b.texture).__webglTexture,Ee.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const qe=b.depthTexture;if(_e.__boundDepthTexture!==qe){if(qe!==null&&Ee.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(b)}}const Me=b.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(xe=!0);const Ne=Ee.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?W=Ne[U][q]:W=Ne[U],X=!0):b.samples>0&&Ie.useMultisampledRTT(b)===!1?W=Ee.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[q]:W=Ne,K.copy(b.viewport),re.copy(b.scissor),ce=b.scissorTest}else K.copy(ge).multiplyScalar(te).floor(),re.copy(we).multiplyScalar(te).floor(),ce=ke;if(q!==0&&(W=D),se.bindFramebuffer(P.FRAMEBUFFER,W)&&se.drawBuffers(b,W),se.viewport(K),se.scissor(re),se.setScissorTest(ce),X){const _e=Ee.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,q)}else if(xe){const _e=U;for(let Me=0;Me<b.textures.length;Me++){const Ne=Ee.get(b.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,Ne.__webglTexture,q,_e)}}else if(b!==null&&q!==0){const _e=Ee.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,q)}V=-1};function Kl(b){const U=Ee.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=We.textureFormatReadable(b.format),U.__typeReadable=We.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,q,W,X,xe,Ce,_e=0){if(!(b&&b.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce],Array.isArray(Me)&&(Me=Me[0])),Me){se.bindFramebuffer(P.FRAMEBUFFER,Me);try{const Ne=b.textures[_e],qe=Ne.format,at=Ne.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e);const Le=Kl(Ne);if(Le.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&q>=0&&q<=b.height-X&&P.readPixels(U,q,W,X,de.convert(qe),de.convert(at),xe)}finally{const Ne=Y!==null?Ee.get(Y).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,U,q,W,X,xe,Ce,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce],Array.isArray(Me)&&(Me=Me[0])),Me)if(U>=0&&U<=b.width-W&&q>=0&&q<=b.height-X){se.bindFramebuffer(P.FRAMEBUFFER,Me);const Ne=b.textures[_e],qe=Ne.format,at=Ne.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e);const Le=Kl(Ne);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.bufferData(P.PIXEL_PACK_BUFFER,xe.byteLength,P.STREAM_READ),P.readPixels(U,q,W,X,de.convert(qe),de.convert(at),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Mt=Y!==null?Ee.get(Y).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,Mt);const gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Tf(P,gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ot),P.deleteSync(gt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,q=0){const W=Math.pow(2,-q),X=Math.floor(b.image.width*W),xe=Math.floor(b.image.height*W),Ce=U!==null?U.x:0,_e=U!==null?U.y:0;Ie.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Ce,_e,X,xe),se.unbindTexture()},this.copyTextureToTexture=function(b,U,q=null,W=null,X=0,xe=0){let Ce,_e,Me,Ne,qe,at,Le,ot,Mt;const gt=b.isCompressedTexture?b.mipmaps[xe]:b.image;if(q!==null)Ce=q.max.x-q.min.x,_e=q.max.y-q.min.y,Me=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,qe=q.min.y,at=q.isBox3?q.min.z:0;else{const ct=Math.pow(2,-X);Ce=Math.floor(gt.width*ct),_e=Math.floor(gt.height*ct),b.isDataArrayTexture?Me=gt.depth:b.isData3DTexture?Me=Math.floor(gt.depth*ct):Me=1,Ne=0,qe=0,at=0}W!==null?(Le=W.x,ot=W.y,Mt=W.z):(Le=0,ot=0,Mt=0);const mt=de.convert(U.format),Ut=de.convert(U.type);let Pe;U.isData3DTexture?(Ie.setTexture3D(U,0),Pe=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ie.setTexture2DArray(U,0),Pe=P.TEXTURE_2D_ARRAY):(Ie.setTexture2D(U,0),Pe=P.TEXTURE_2D),se.activeTexture(P.TEXTURE0),se.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),se.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),se.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const Ht=se.getParameter(P.UNPACK_ROW_LENGTH),dt=se.getParameter(P.UNPACK_IMAGE_HEIGHT),fi=se.getParameter(P.UNPACK_SKIP_PIXELS),Ft=se.getParameter(P.UNPACK_SKIP_ROWS),Js=se.getParameter(P.UNPACK_SKIP_IMAGES);se.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),se.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),se.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),se.pixelStorei(P.UNPACK_SKIP_ROWS,qe),se.pixelStorei(P.UNPACK_SKIP_IMAGES,at);const $n=b.isDataArrayTexture||b.isData3DTexture,pi=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const ct=Ee.get(b),It=Ee.get(U),an=Ee.get(ct.__renderTarget),xt=Ee.get(It.__renderTarget);se.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Rt=0;Rt<Me;Rt++)$n&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(b).__webglTexture,X,at+Rt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,xe,Mt+Rt)),P.blitFramebuffer(Ne,qe,Ne+Ce,qe+_e,Le,ot,Le+Ce,ot+_e,P.DEPTH_BUFFER_BIT,P.NEAREST);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Ee.has(b)){const ct=Ee.get(b),It=Ee.get(U);se.bindFramebuffer(P.READ_FRAMEBUFFER,R),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let an=0;an<Me;an++)$n?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ct.__webglTexture,X,at+an):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ct.__webglTexture,X),pi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.__webglTexture,xe,Mt+an):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,It.__webglTexture,xe),X!==0?P.blitFramebuffer(Ne,qe,Ne+Ce,qe+_e,Le,ot,Le+Ce,ot+_e,P.COLOR_BUFFER_BIT,P.NEAREST):pi?P.copyTexSubImage3D(Pe,xe,Le,ot,Mt+an,Ne,qe,Ce,_e):P.copyTexSubImage2D(Pe,xe,Le,ot,Ne,qe,Ce,_e);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pi?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Pe,xe,Le,ot,Mt,Ce,_e,Me,mt,Ut,gt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Pe,xe,Le,ot,Mt,Ce,_e,Me,mt,gt.data):P.texSubImage3D(Pe,xe,Le,ot,Mt,Ce,_e,Me,mt,Ut,gt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xe,Le,ot,Ce,_e,mt,Ut,gt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xe,Le,ot,gt.width,gt.height,mt,gt.data):P.texSubImage2D(P.TEXTURE_2D,xe,Le,ot,Ce,_e,mt,Ut,gt);se.pixelStorei(P.UNPACK_ROW_LENGTH,Ht),se.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt),se.pixelStorei(P.UNPACK_SKIP_PIXELS,fi),se.pixelStorei(P.UNPACK_SKIP_ROWS,Ft),se.pixelStorei(P.UNPACK_SKIP_IMAGES,Js),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&P.generateMipmap(Pe),se.unbindTexture()},this.initRenderTarget=function(b){Ee.get(b).__webglFramebuffer===void 0&&Ie.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ie.setTextureCube(b,0):b.isData3DTexture?Ie.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ie.setTexture2DArray(b,0):Ie.setTexture2D(b,0),se.unbindTexture()},this.resetState=function(){$=0,F=0,Y=null,se.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function gd(s,e){if(e===ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fo||e===$d){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Fo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Pu(s){const e=new Map,t=new Map,n=s.clone();return Iu(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Iu(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Iu(s.children[n],e.children[n],t)}class Qv extends us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ix(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new _d(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _d(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _x(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ks.extractUrlBase(e);a=ks.resolveURL(c,this.path)}else a=ks.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new mu(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Nu){try{a[tt.KHR_BINARY_GLTF]=new vx(e)}catch(u){i&&i(u);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Px(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const u=r.extensionsUsed[d],h=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:a[u]=new tx;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[u]=new xx(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[u]=new Sx;break;case tt.KHR_MESH_QUANTIZATION:a[u]=new yx;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function jv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function yt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ex{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Ge(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Qt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Tl(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qr(d),c.distance=u;break;case"spot":c=new zp(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class tx{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(e,t,n){const i=[];e.color=new Ge(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}}class nx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class ix{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(r,r)}return Promise.all(i)}}class sx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class rx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class ax{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class ox{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class lx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class cx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}}class dx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ux{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(i)}}class hx{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class fx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return yt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){const n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class px{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class mx{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class gx{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class _d{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,u=i.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,u,h,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*u);return a.decodeGltfBuffer(new Uint8Array(f),d,u,h,i.mode,i.filter),f})})}else return null}}class _x{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==en.TRIANGLES&&c.mode!==en.TRIANGLE_STRIP&&c.mode!==en.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(const m of u){const v=new Qe,g=new z,p=new sn,x=new z(1,1,1),T=new pp(m.geometry,m.material,h);for(let E=0;E<h;E++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,E),l.SCALE&&x.fromBufferAttribute(l.SCALE,E),T.setMatrixAt(E,v.compose(g,p,x));let y=null;for(const E in l)if(E==="_COLOR_0"){const A=l[E];T.instanceColor=new qr(A.array,A.itemSize,A.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){const _=T.geometry;y=new Kt,y.name=_.name;for(const M in _.attributes)y.setAttribute(M,_.attributes[M]);for(const M in _.morphAttributes)y.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(const M of _.groups)y.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),T.geometry=y}const A=l[E];y.setAttribute(E,new qr(A.array,A.itemSize,A.normalized))}vt.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),f.push(T)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Nu="glTF",Es=12,vd={JSON:1313821514,BIN:5130562};class vx{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Es),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Es,r=new DataView(e,Es);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===vd.JSON){const c=new Uint8Array(e,Es+a,o);this.content=n.decode(c)}else if(l===vd.BIN){const c=Es+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const d in a){const u=Vo[d]||d.toLowerCase();o[u]=a[d]}for(const d in e.attributes){const u=Vo[d]||d.toLowerCase();if(a[d]!==void 0){const h=n.accessors[e.attributes[d]],f=ji[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,h){i.decodeDracoFile(d,function(f){for(const m in f.attributes){const v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}u(f)},o,c,Qt,h)})})}}class Sx{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class yx{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class ku extends ls{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=i-t,u=(n-t)/d,h=u*u,f=h*u,m=e*c,v=m-c,g=-2*f+3*h,p=f-h,x=1-g,T=p-h+u;for(let y=0;y!==o;y++){const E=a[v+y+o],A=a[v+y+l]*d,_=a[m+y+o],M=a[m+y]*d;r[y]=x*E+T*A+g*_+p*M}return r}}const Mx=new sn;class bx extends ku{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Mx.fromArray(r).normalize().toArray(r),r}}const en={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xd={9728:Tt,9729:Dt,9984:Bd,9985:kr,9986:ws,9987:Mn},Sd={33071:yn,33648:zr,10497:is},qa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ex={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Bs},Ya={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),s.DefaultMaterial}function xi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ax(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){const u=e[c];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(h)}if(i){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(h)}if(r){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const d=c[0],u=c[1],h=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function wx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cx(s){let e;const t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Za(t.attributes):e=s.indices+":"+Za(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Za(s.targets[n]);return e}function Za(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Wo(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Lx=new Qe;class Px{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Gp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return xi(r,o,i),xn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,d]of a.children.entries())r(d,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ks.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=qa[i.type],o=ji[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new rn(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=qa[i.type],c=ji[i.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(f&&f!==u){const p=Math.floor(h/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let T=t.cache.get(x);T||(v=new c(o,p*f,i.count*f/d),T=new rp(v,f/d),t.cache.add(x,T)),g=new vl(T,l,h%f/d,m)}else o===null?v=new c(i.count*l):v=new c(o,h,i.count*l),g=new rn(v,l,m);if(i.sparse!==void 0){const p=qa.SCALAR,x=ji[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new x(a[1],T,i.sparse.count*p),A=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new rn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,M=E.length;_<M;_++){const N=E[_];if(g.setX(N,A[_*l]),l>=2&&g.setY(N,A[_*l+1]),l>=3&&g.setZ(N,A[_*l+2]),l>=4&&g.setW(N,A[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return d.magFilter=xd[h.magFilter]||Dt,d.minFilter=xd[h.minFilter]||Mn,d.wrapS=Sd[h.wrapS]||is,d.wrapT=Sd[h.wrapT]||is,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Tt&&d.minFilter!==Dt,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,m){t.parse(h,f,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(l).then(function(h){return new Promise(function(f,m){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){const p=new Pt(g);p.needsUpdate=!0,f(p)}),t.load(ks.resolveURL(h,r.path),v,void 0,m)})})}const u=d.then(function(h){return c===!0&&o.revokeObjectURL(l),xn(h,a),h.userData.mimeType=a.mimeType||Rx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ou,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new au,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return An}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){const u=i[tt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Qt),o.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,kt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);const d=r.alphaMode||Ya.OPAQUE;if(d===Ya.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Ya.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new rt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==bn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bn){const u=r.emissiveFactor;o.emissive=new Ge().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&a!==bn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),xn(u,r),t.associations.set(u,{materials:e}),r.extensions&&xi(i,u,r),u})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return yd(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],d=Cx(c),u=i[d];if(u)a.push(u.promise);else{let h;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=yd(new Kt,c,t),c.mode===en.TRIANGLE_STRIP?h=h.then(f=>gd(f,$d)):c.mode===en.TRIANGLE_FAN&&(h=h.then(f=>gd(f,Fo))),i[d]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?Tx(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,m=d.length;f<m;f++){const v=d[f],g=a[f];let p;const x=c[f];if(g.mode===en.TRIANGLES||g.mode===en.TRIANGLE_STRIP||g.mode===en.TRIANGLE_FAN||g.mode===void 0){const T=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=T&&y?new up(v,x):new St(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===en.LINES)p=new gp(v,x);else if(g.mode===en.LINE_STRIP)p=new Ml(v,x);else if(g.mode===en.LINE_LOOP)p=new _p(v,x);else if(g.mode===en.POINTS)p=new vp(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&wx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),xn(p,r),g.extensions&&xi(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&xi(i,u[0],r),u[0];const h=new pn;r.extensions&&xi(i,h,r),t.associations.set(h,{meshes:e});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(zf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new El(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,d=a.length;c<d;c++){const u=a[c];if(u){o.push(u);const h=new Qe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Sl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let u=0,h=i.channels.length;u<h;u++){const f=i.channels[u],m=i.samplers[f.sampler],v=f.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),d.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){const h=u[0],f=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let T=0,y=h.length;T<y;T++){const E=h[T],A=f[T],_=m[T],M=v[T],N=g[T];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const C=n._createAnimationTracks(E,A,_,M,N);if(C)for(let L=0;L<C.length;L++)p.push(C[L])}const x=new Go(r,void 0,p);return xn(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,d=o.length;c<d;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Lx)});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);if(d.userData.pivot!==void 0&&u.length>0){const f=d.userData.pivot,m=u[0];d.pivot=new z().fromArray(f),d.position.x-=f[0],d.position.y-=f[1],d.position.z-=f[2],m.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(r.isBone===!0?d=new ru:c.length>1?d=new pn:c.length===1?d=c[0]:d=new vt,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(r.name&&(d.userData.name=r.name,d.name=a),xn(d,r),r.extensions&&xi(n,d,r),r.matrix!==void 0){const u=new Qe;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!i.associations.has(d))i.associations.set(d,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(d);i.associations.set(d,{...u})}return i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new pn;n.name&&(r.name=i.createUniqueName(n.name)),xn(r,n),n.extensions&&xi(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,u=l.length;d<u;d++){const h=l[d];h.parent!==null?r.add(Pu(h)):r.add(h)}const c=d=>{const u=new Map;for(const[h,f]of i.associations)(h instanceof Tn||h instanceof Pt)&&u.set(h,f);return d.traverse(h=>{const f=i.associations.get(h);f!=null&&u.set(h,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}jn[r.path]===jn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let d;switch(jn[r.path]){case jn.weights:d=Xs;break;case jn.rotation:d=$s;break;case jn.translation:case jn.scale:d=Jr;break;default:switch(n.itemSize){case 1:d=Xs;break;case 2:case 3:default:d=Jr;break}break}const u=i.interpolation!==void 0?Ex[i.interpolation]:Gs,h=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){const v=new d(l[f]+"."+jn[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Wo(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof $s?bx:ku;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ix(s,e,t){const n=e.attributes,i=new Wn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){const d=Wo(ji[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new z,l=new z;for(let c=0,d=r.length;c<d;c++){const u=r[c];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){const v=Wo(ji[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Ln;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function yd(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Vo[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return it.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),xn(s,e),Ix(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ax(s,e.targets,t):s})}const Nx=new Qv,Md=new Map;function kx(s){return s.visual.modelUrl&&s.visual.modelUrl.trim().length>0?s.visual.modelUrl:`./assets/models/${s.id}.glb`}function Dx(s){const e=Md.get(s);if(e)return e;const t=new Promise(n=>{Nx.load(s,i=>n(i),void 0,()=>n(null))});return Md.set(s,t),t}function Ux(s){const e=new pn,t=new An({color:new Ge(s.visual.primary),roughness:.45,metalness:.35}),n=new An({color:new Ge(s.visual.secondary),roughness:.55,metalness:.25}),i=new An({color:new Ge(s.visual.glow),emissive:new Ge(s.visual.glow),emissiveIntensity:.85}),r=new St(new Vn(.56,.72,.34),t);r.position.y=1.05,r.castShadow=!0;const a=new St(new oa(.2,12,10),n);a.position.y=1.62,a.castShadow=!0;const o=new St(new aa(.09,.08,.65,8),n);o.position.set(-.15,.34,0);const l=o.clone();l.position.x=.15;const c=new St(new Vn(.09,.95,.12),i);return c.position.set(.42,1.08,.22),c.rotation.x=.55,e.add(r,a,o,l,c),e}async function Du(s){const e=kx(s),t=await Dx(e);if(t&&t.scene){const n=Pu(t.scene);return n.traverse(i=>{if(i.isMesh){const r=i;r.castShadow=!0,r.receiveShadow=!0}}),{root:n,animations:t.animations??[],fromGlb:!0}}return{root:Ux(s),animations:[],fromGlb:!1}}class Fx{container;unitMap;scene;camera;renderer;hudLayer;fxLayer;resizeObserver;fighters=new Map;projectiles=[];shockwaves=[];width=760;height=428;destroyed=!1;initEpoch=0;constructor(e,t){this.container=e,this.unitMap=new Map(t.map(i=>[i.id,i])),this.scene=new nu,this.scene.background=new Ge("#070b14"),this.scene.fog=new _l("#070b14",16,30);const n=e.getBoundingClientRect();this.width=Math.max(300,n.width||760),this.height=Math.max(170,n.height||428),this.camera=new Xt(40,this.width/this.height,.5,60),this.camera.position.set(0,8.6,12.2),this.camera.lookAt(0,.9,0),this.renderer=new Lu({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(this.width,this.height),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wd,this.renderer.domElement.className="arena-webgl-canvas",this.hudLayer=document.createElement("div"),this.hudLayer.className="arena-hud-layer",this.fxLayer=document.createElement("div"),this.fxLayer.className="arena-fx-layer",this.container.append(this.renderer.domElement,this.hudLayer,this.fxLayer),this.buildArenaStage(),this.resizeObserver=new ResizeObserver(()=>this.syncSize()),this.resizeObserver.observe(this.container),this.syncSize()}buildArenaStage(){const e=new gu("#c7d2fe","#1e1b4b",1.25);this.scene.add(e);const t=new Tl("#fde68a",1.85);t.position.set(4,12,7),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=2,t.shadow.camera.far=28,t.shadow.camera.left=-9,t.shadow.camera.right=9,t.shadow.camera.top=7,t.shadow.camera.bottom=-7,this.scene.add(t);const n=new Qr("#10b981",3.5,11);n.position.set(-5.5,2.8,0);const i=new Qr("#f43f5e",3.5,11);i.position.set(5.5,2.8,0),this.scene.add(n,i);const r=new St(new Vn(15.5,.6,8.8),new An({color:"#0f172a",roughness:.78,metalness:.25}));r.position.y=-.3,r.receiveShadow=!0,this.scene.add(r);const a=new St(new Vn(15.8,.22,9.1),new An({color:"#78572a",roughness:.4,metalness:.7}));a.position.y=-.46,this.scene.add(a);const o=new St(new qs(1.15,8.6),new An({color:"#0284c7",emissive:"#38bdf8",emissiveIntensity:.55,roughness:.2}));o.rotation.x=-Math.PI/2,o.position.y=.01,this.scene.add(o)}syncSize(){const e=this.container.getBoundingClientRect();e.width<=0||e.height<=0||(this.width=e.width,this.height=e.height,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height))}getSlotWorldPosition(e){const t=e.team==="player"?-1:1;if(e.isFrontline){const r=t*2.45,a=e.slot===0?-1.45:1.45;return new z(r,0,a)}const n=Math.max(0,e.slot-2),i=[-2.55,0,2.55];return new z(t*5.05,0,i[n]??0)}clearStageUnits(){for(const e of this.fighters.values())this.scene.remove(e.group),e.hudEl.remove();this.fighters.clear();for(const e of this.projectiles)this.scene.remove(e.mesh);for(const e of this.shockwaves)this.scene.remove(e.mesh);this.projectiles=[],this.shockwaves=[],this.fxLayer.replaceChildren()}async syncRoster(e){this.initEpoch+=1;const t=this.initEpoch;this.clearStageUnits();const n=e.units.map(async i=>{const r=this.unitMap.get(i.unitId);if(!r)return;const a=this.getSlotWorldPosition(i),o=new pn;o.position.copy(a);const l=i.team==="player"?"#10b981":"#f43f5e",c=new St(new Ws(.55,.72,24),new bn({color:l,side:Zt}));c.rotation.x=-Math.PI/2,c.position.y=.02,o.add(c);const d=document.createElement("div");d.className=`hud-unit-plate ${i.team}`;const u=document.createElement("div");u.className="hud-unit-name",u.textContent=i.name;const h=document.createElement("div");h.className="hud-bars";const f=document.createElement("div");f.className="hud-hp-track";const m=document.createElement("div");m.className="hud-hp-fill";const v=document.createElement("div");v.className="hud-shield-fill",f.append(m,v);const g=document.createElement("div");g.className="hud-en-track";const p=document.createElement("div");p.className="hud-en-fill",g.appendChild(p),h.append(f,g);const x=document.createElement("div");x.className="hud-status-pill";const T=document.createElement("div");T.className="hud-cast-pill",d.append(T,x,h,u);const y=await Du(r);if(this.destroyed||this.initEpoch!==t)return;const E=new pn;E.add(y.root),E.rotation.y=i.team==="player"?Math.PI/2:-Math.PI/2,o.add(E);let A=null;const _=new Map;if(y.animations.length>0){A=new vu(y.root);for(const N of y.animations){const C=A.clipAction(N);_.set(N.name,C)}const M=_.get("Idle");M&&M.play()}this.scene.add(o),this.hudLayer.appendChild(d),this.fighters.set(i.uid,{unit:i,def:r,group:o,mixer:A,clips:_,activeClipName:"Idle",basePos:a,lungeOffset:0,hudEl:d,hpFill:m,shieldFill:v,enFill:p,statusEl:x,castEl:T,castTimer:0})});await Promise.all(n)}playClip(e,t){if(!e.mixer)return;const n=e.clips.get(t);if(!n)return;const i=e.clips.get(e.activeClipName);if(i&&i!==n&&i.fadeOut(.12),e.activeClipName=t,n.reset(),t==="Attack"||t==="Hit"){n.setLoop(dl,1),n.clampWhenFinished=!1;const r=a=>{a.action===n&&(e.mixer?.removeEventListener("finished",r),e.unit.alive&&this.playClip(e,"Idle"))};e.mixer.addEventListener("finished",r)}else n.setLoop(ul,1/0);n.fadeIn(.1).play()}spawnFloatingNumber(e,t,n){const i=e.clone();i.y+=1.95,i.project(this.camera);const r=(i.x+1)*.5*this.width,a=(-i.y+1)*.5*this.height,o=document.createElement("div");o.className=`arena-float-num ${n}`,o.textContent=t,o.style.left=`${Math.round(r+(Math.random()-.5)*18)}px`,o.style.top=`${Math.round(a)}px`,this.fxLayer.appendChild(o),window.setTimeout(()=>o.remove(),820)}ingestEvents(e,t){const n=new Map(t.units.map(i=>[i.uid,i]));for(const i of e){const r=this.fighters.get(i.sourceUid),a=i.targetUid?this.fighters.get(i.targetUid):void 0,o=n.get(i.sourceUid);if(r&&(i.kind==="skill"&&i.label&&(r.castEl.textContent=i.label,r.castTimer=1.15),(i.kind==="attack"||i.kind==="skill"||i.kind==="proc")&&(r.lungeOffset=r.unit.team==="player"?.55:-.55,this.playClip(r,"Attack"))),a){if(i.kind==="attack"||i.kind==="skill"){if(r&&(o?.range==="ranged"||i.kind==="skill")){const l=new St(new oa(i.kind==="skill"?.18:.12,8,8),new bn({color:r.def.visual.glow})),c=r.basePos.clone().add(new z(0,1.15,0)),d=a.basePos.clone().add(new z(0,1.05,0));l.position.copy(c),this.scene.add(l),this.projectiles.push({mesh:l,from:c,to:d,progress:0})}a.unit.alive&&this.playClip(a,"Hit")}if(i.isAoe&&r){const l=new St(new Ws(.3,.52,24),new bn({color:r.def.visual.glow,side:Zt,transparent:!0,opacity:.85}));l.rotation.x=-Math.PI/2,l.position.copy(a.basePos).add(new z(0,.08,0)),this.scene.add(l),this.shockwaves.push({mesh:l,progress:0})}if(i.amount&&i.amount>0){const l=i.kind==="heal"?`+${i.amount}`:i.kind==="shield"?`SHD +${i.amount}`:i.kind==="stun"?`STUN ${i.amount.toFixed(1)}s`:i.kind==="revive"?`REVIVE +${i.amount}`:`-${i.amount}${i.isCrit?"!":""}`,c=i.kind==="heal"?"heal":i.kind==="shield"?"shield":i.kind==="stun"?"stun":i.kind==="revive"?"heal":i.isCrit?"crit":"dmg";this.spawnFloatingNumber(a.group.position,l,c)}else i.kind==="miss"&&this.spawnFloatingNumber(a.group.position,"DODGE","miss")}}if(t.finished)for(const i of this.fighters.values())i.unit.alive&&i.unit.team===t.winner&&this.playClip(i,"Victory")}render(e,t){if(this.destroyed)return;this.projectiles=this.projectiles.filter(i=>(i.progress=Math.min(1,i.progress+t*4.5),i.mesh.position.lerpVectors(i.from,i.to,i.progress),i.progress>=1?(this.scene.remove(i.mesh),!1):!0)),this.shockwaves=this.shockwaves.filter(i=>{i.progress+=t*2.4;const r=1+i.progress*3.5;return i.mesh.scale.set(r,r,1),i.mesh.material.opacity=Math.max(0,1-i.progress),i.progress>=1?(this.scene.remove(i.mesh),!1):!0});const n=new z;for(const i of this.fighters.values()){const r=i.unit;i.lungeOffset*=Math.max(0,1-t*10),i.group.position.set(i.basePos.x+i.lungeOffset,i.basePos.y,i.basePos.z),r.alive?(i.group.visible=!0,i.group.scale.setScalar(1)):i.group.scale.setScalar(.55),i.mixer&&i.mixer.update(t*(e.finished,1)),r.alive?i.hudEl.style.opacity="1":i.hudEl.style.opacity="0.28";const a=Math.max(0,Math.min(100,r.hp/r.maxHp*100)),o=Math.max(0,Math.min(100,r.shield/r.maxHp*100)),l=Math.max(0,Math.min(100,r.energy/r.maxEnergy*100));i.hpFill.style.width=`${a.toFixed(1)}%`,i.shieldFill.style.width=`${o.toFixed(1)}%`,i.enFill.style.width=`${l.toFixed(1)}%`,r.alive&&r.stunRemainingSec>0?(i.statusEl.textContent="STUN",i.statusEl.style.display="inline-block"):r.alive&&r.tauntRemainingSec>0?(i.statusEl.textContent="TAUNT",i.statusEl.style.display="inline-block"):i.statusEl.style.display="none",i.castTimer>0?(i.castTimer=Math.max(0,i.castTimer-t),i.castEl.style.display=i.castTimer>0?"inline-block":"none"):i.castEl.style.display="none",n.copy(i.group.position),n.y+=2.08,n.project(this.camera);const c=(n.x+1)*.5*this.width,d=(-n.y+1)*.5*this.height;i.hudEl.style.transform=`translate3d(${Math.round(c)}px, ${Math.round(d)}px, 0) translate(-50%, -100%)`}this.renderer.render(this.scene,this.camera)}destroy(){this.destroyed=!0,this.resizeObserver.disconnect(),this.clearStageUnits(),this.renderer.dispose(),this.renderer.domElement.remove(),this.hudLayer.remove(),this.fxLayer.remove()}}let Ar=null;function Ox(){if(Ar&&document.body.contains(Ar))return Ar;const s=document.createElement("div");return s.className="toast-region",s.setAttribute("role","status"),s.setAttribute("aria-live","polite"),document.body.appendChild(s),Ar=s,s}function ht(s,e="info"){const t=Ox(),n=document.createElement("div");n.className=`toast-item ${e}`,n.textContent=s,t.appendChild(n),window.setTimeout(()=>{n.remove()},3200)}function Xo(s){return new Promise(e=>{const t=document.createElement("div");t.className="modal-backdrop",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true");const n=document.createElement("div");n.className="modal-card";const i=document.createElement("h3");i.textContent=s.title;const r=document.createElement("p");r.className="muted",r.textContent=s.body;const a=document.createElement("div");a.className="modal-actions";const o=document.createElement("button");o.type="button",o.className="btn",o.textContent=s.cancelLabel??"Cancel";const l=document.createElement("button");l.type="button",l.className=s.danger?"btn btn-danger":"btn btn-primary",l.textContent=s.confirmLabel??"Confirm";const c=d=>{t.remove(),e(d)};o.addEventListener("click",()=>c(!1)),l.addEventListener("click",()=>c(!0)),t.addEventListener("click",d=>{d.target===t&&c(!1)}),a.append(o,l),n.append(i,r,a),t.appendChild(n),document.body.appendChild(t),l.focus()})}function $o(s){const e=Math.floor(s/3600),t=Math.floor(s%3600/60),n=Math.floor(s%60);return[e,t,n].map(i=>String(i).padStart(2,"0")).join(":")}function Bx(s,e){const{state:t,rules:n}=s,i=Gr(t,Date.now(),n),r=document.createElement("div");r.className="modal-backdrop",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true");const a=document.createElement("div");a.className="modal-card";const o=document.createElement("h3");o.textContent="AFK Bounty Chest";const l=document.createElement("p");l.className="muted",l.textContent=`Accumulates up to ${n.afk.maxOfflineHours}h based on Highest Stage (${Math.max(1,t.highestClearedStage)}). Claim 15m+ chests for bonus gear!`;const c=document.createElement("div");c.className="afk-timer-box";const d=document.createElement("span");d.className="muted",d.textContent="Elapsed AFK Time";const u=document.createElement("span");u.className="afk-timer-value",u.textContent=$o(i.elapsedSec)+(i.capped?" (MAX)":""),c.append(d,u);const h=document.createElement("div");h.className="afk-loot-grid";const f=(p,x,T)=>{const y=document.createElement("div");y.className="afk-loot-cell";const E=document.createElement("span");E.className="label",E.textContent=p;const A=document.createElement("span");A.className=`val ${T}`,A.textContent=x,y.append(E,A),h.appendChild(y)};f("Gold",i.gold.toLocaleString(),"res-gold"),f("Hero XP",i.xp.toLocaleString(),"res-xp"),f("Arcane Shards",i.shards.toLocaleString(),"res-shards"),f("Summon Tickets",i.tickets.toLocaleString(),"res-tickets");const m=document.createElement("div");m.className="modal-actions";const v=document.createElement("button");v.type="button",v.className="btn",v.textContent="Close",v.addEventListener("click",()=>r.remove());const g=document.createElement("button");g.type="button",g.className="btn btn-primary",g.textContent="Claim Rewards",g.disabled=i.gold===0&&i.xp===0&&i.shards===0&&i.tickets===0,g.addEventListener("click",()=>{const p=Lh(t,Date.now(),n);let x="";if(p.elapsedSec>=900){const T=Td(Math.max(1,t.highestClearedStage),Ti(Date.now()),`afk_${Date.now()}`);t.gearInventory[T.id]=T,x=`, +1 ${T.name}`}s.onStateChanged(),ht(`Claimed AFK: +${p.gold}G, +${p.xp} XP, +${p.shards} Shards, +${p.tickets} Tix${x}`,"success"),r.remove(),e()}),m.append(v,g),a.append(o,l,c,h,m),r.appendChild(a),r.addEventListener("click",p=>{p.target===r&&r.remove()}),document.body.appendChild(r)}function Gx(s,e){const{state:t,rules:n,units:i}=e,r=Ks(i);let a="hub",o=0,l=!1,c=!0,d=!1,u=!1,h=null,f="damage",m=null,v=null,g=null,p=null,x=!1,T=0,y=0,E=0,A=null;const _=()=>{const F=[];return t.squad.forEach((Y,V)=>{if(!Y)return;const G=t.owned[Y];G&&F.push({unitId:Y,level:Yi(t,Y,n),star:G.star,subTier:G.subTier??0,gearBonus:Ko(G,t.gearInventory,n),slot:V})}),F},M=F=>ps(F,n,i).enemies.map((V,G)=>({unitId:V.unitId,level:V.level,star:V.star,slot:G})),N=F=>ps(F,n,i).enemies.reduce((V,G)=>{const K=r.get(G.unitId);return K?V+ri(K,G.level,G.star,n).combatPower:V},0),C=()=>{v?.destroy(),v=null,g?.destroy(),g=null,p?.destroy(),p=null,A=null};let L=null;const k=()=>{C(),s.replaceChildren();const F=ps(t.currentStage,n,i),Y=Ir(t,n,i),V=document.createElement("div");V.className="campaign-hub-stage";const G=document.createElement("canvas");G.className="hub-diorama-canvas",V.appendChild(G),v=new ec(G,i,t.customUnitAssets);const K=t.squad.map((be,P)=>({def:be?r.get(be):void 0,slot:P})).filter(be=>!!be.def),re=F.enemies.map((be,P)=>({def:r.get(be.unitId),slot:P})).filter(be=>!!be.def),ce=document.createElement("div");ce.className="hub-top-banner";const O=document.createElement("div");O.className="stage-pill-row";const Z=document.createElement("button");Z.type="button",Z.className="btn btn-sm",Z.textContent="‹",Z.setAttribute("aria-label","Previous Stage"),Z.disabled=t.currentStage<=1,Z.addEventListener("click",()=>{t.currentStage<=1||(t.currentStage-=1,e.onStateChanged(),k())});const j=document.createElement("div");j.className="stage-title-box";const ue=document.createElement("h2");ue.className="stage-title",ue.textContent=`Stage ${F.stage}: ${F.name}`;const te=document.createElement("div");te.className="stage-zone tabular-nums",te.textContent=`${F.zone} · Squad Power ${Y.totalPower.toLocaleString()}`,j.append(ue,te);const ae=document.createElement("button");ae.type="button",ae.className="btn btn-sm",ae.textContent="›",ae.setAttribute("aria-label","Next Stage"),ae.disabled=t.currentStage>t.highestClearedStage,ae.addEventListener("click",()=>{t.currentStage>t.highestClearedStage||(t.currentStage+=1,e.onStateChanged(),k())}),O.append(Z,j,ae);const Ae=document.createElement("div");Ae.className="synergy-bar";for(const be of Y.synergies){const P=document.createElement("span");P.className="synergy-chip",P.textContent=be.name,Ae.appendChild(P)}ce.append(O,Ae);const ge=document.createElement("div");ge.className="hub-util-row";const we=document.createElement("button");we.type="button",we.className="side-util-btn",we.innerHTML="<span>⚡</span><span>Fast +2h</span>",we.addEventListener("click",()=>{t.lastAfkClaimAt-=7200*1e3,e.onStateChanged(),nt(),ht("Added +2 hours to AFK Bounty Chest!","info")});const ke=document.createElement("button");ke.type="button",ke.className="side-util-btn",ke.innerHTML="<span>◈</span><span>Crystal</span>",ke.addEventListener("click",()=>e.onNavigateTab?.("crystal"));const Te=document.createElement("button");Te.type="button",Te.className="side-util-btn",Te.innerHTML="<span>🛡</span><span>Formation</span>",Te.addEventListener("click",()=>{a="prep",D()});const ze=document.createElement("a");ze.className="side-util-btn",ze.href="./versions/",ze.innerHTML="<span>📜</span><span>History</span>",ge.append(we,ke,Te,ze);const Xe=document.createElement("div");Xe.className="hub-bottom-cta";const lt=document.createElement("button");lt.type="button",lt.className="afk-chest-float";const Be=document.createElement("span");Be.className="afk-chest-icon",Be.innerHTML='<svg width="28" height="24" viewBox="0 0 28 24" aria-hidden="true"><rect x="2" y="8" width="24" height="14" rx="3" fill="#78350F" stroke="#FDE68A" stroke-width="1.6"/><path d="M2 10 C2 5 6 3 14 3 C22 3 26 5 26 10 Z" fill="#B45309" stroke="#FDE68A" stroke-width="1.6"/><rect x="11" y="9" width="6" height="6" rx="1.5" fill="#FDE047" stroke="#451A03" stroke-width="1"/></svg>';const $e=document.createElement("div");$e.className="afk-chest-meta";const Ke=document.createElement("span");Ke.className="afk-chest-label",Ke.textContent="AFK Bounty Chest · Tap to Claim",A=document.createElement("span"),A.className="afk-chest-timer",$e.append(Ke,A),lt.append(Be,$e),lt.addEventListener("click",()=>Bx(e,nt));const He=document.createElement("button");He.type="button",He.className="btn btn-primary begin-battle-btn",He.textContent="BEGIN BATTLE",He.addEventListener("click",()=>{a="prep",D()}),Xe.append(ge,lt,He),V.append(ce,Xe),s.appendChild(V);const nt=()=>{if(!A)return;const be=Gr(t,Date.now(),n);A.textContent=`${$o(be.elapsedSec)} · +${be.gold.toLocaleString()}G`};nt(),L=be=>{v?.renderIdleDiorama(K,re,be)}},D=()=>{C(),s.replaceChildren();const F=ps(t.currentStage,n,i),Y=Ir(t,n,i),V=N(t.currentStage),G=document.createElement("section");G.className="panel";const K=document.createElement("div");K.className="panel-header";const re=document.createElement("h2");re.className="panel-title",re.textContent=`Prepare · Stage ${F.stage}: ${F.name}`;const ce=document.createElement("button");ce.type="button",ce.className="btn btn-sm",ce.textContent="‹ Campaign",ce.addEventListener("click",()=>{a="hub",k()}),K.append(re,ce);const O=document.createElement("div");O.className="prep-vs-bar tabular-nums";const Z=document.createElement("strong");Z.style.color="#34D399",Z.textContent=`Radiant PWR ${Y.totalPower.toLocaleString()}`;const j=document.createElement("span");j.className="vs-pill",j.textContent="VS";const ue=document.createElement("strong");ue.style.color="#FB7185",ue.textContent=`Dire PWR ${V.toLocaleString()}`,O.append(Z,j,ue);const te=document.createElement("div");te.className="slot-tag",te.style.marginBottom="5px",te.textContent="Enemy Lineup";const ae=document.createElement("div");ae.className="enemy-preview-row";for(const Be of F.enemies){const $e=r.get(Be.unitId),Ke=document.createElement("div");if(Ke.className="mini-unit-tile",$e){Ke.appendChild(un($e,t.customUnitAssets[$e.id],"sm"));const He=document.createElement("strong");He.textContent=$e.name;const nt=document.createElement("span");nt.className="muted tabular-nums",nt.style.fontSize="0.62rem",nt.textContent=`Lv ${Be.level}`,Ke.append(He,nt)}ae.appendChild(Ke)}const Ae=document.createElement("div");Ae.className="slot-tag",Ae.style.marginBottom="5px",Ae.textContent="Your 5v5 Formation (Tap slot, then pick hero below)";const ge=document.createElement("div");ge.className="squad-deck",t.squad.forEach((Be,$e)=>{const Ke=n.frontlineSlots.includes($e),He=document.createElement("button");He.type="button",He.className=`squad-slot ${Ke?"frontline":"backline"} ${o===$e?"selected":""}`;const nt=document.createElement("span");nt.className="slot-tag",nt.textContent=Ke?`Front #${$e+1}`:`Back #${$e+1}`,He.appendChild(nt);const be=Be?r.get(Be):void 0;if(be){He.appendChild(un(be,t.customUnitAssets[be.id],"sm"));const P=document.createElement("strong");P.style.fontSize="0.64rem",P.textContent=be.name;const De=document.createElement("span");De.className="muted tabular-nums",De.style.fontSize="0.6rem",De.textContent=`Lv ${Yi(t,be.id,n)}`,He.append(P,De)}else{const P=document.createElement("span");P.className="muted",P.textContent="Empty",He.appendChild(P)}He.addEventListener("click",()=>{o=$e,D()}),ge.appendChild(He)});const we=document.createElement("div");we.className="slot-tag",we.textContent=`Assign Hero to Slot #${o+1}`;const ke=document.createElement("div");ke.className="picker-strip";const Te=Object.keys(t.owned).map(Be=>r.get(Be)).filter(Be=>!!Be);for(const Be of Te){const $e=document.createElement("button");$e.type="button";const Ke=t.squad[o]===Be.id;$e.className=`picker-hero-chip ${Ke?"active":""}`,$e.appendChild(un(Be,t.customUnitAssets[Be.id],"sm"));const He=document.createElement("strong");He.style.whiteSpace="nowrap",He.style.overflow="hidden",He.style.textOverflow="ellipsis",He.style.maxWidth="100%",He.textContent=Be.name;const nt=document.createElement("span");nt.className="muted tabular-nums",nt.style.fontSize="0.6rem",nt.textContent=`Lv ${Yi(t,Be.id,n)}`,$e.append(He,nt),$e.addEventListener("click",()=>{const be=t.squad.indexOf(Be.id),P=t.squad[o]??null;be!==-1&&(t.squad[be]=P),t.squad[o]=Be.id,e.onStateChanged(),D()}),ke.appendChild($e)}const ze=document.createElement("div");ze.style.display="flex",ze.style.gap="8px",ze.style.marginTop="8px";const Xe=document.createElement("button");Xe.type="button",Xe.className="btn",Xe.textContent="Upgrade Heroes",Xe.addEventListener("click",()=>e.onNavigateTab?.("squad"));const lt=document.createElement("button");lt.type="button",lt.className="btn btn-primary",lt.style.flex="1",lt.style.minHeight="44px",lt.style.fontSize="0.98rem",lt.textContent="FIGHT!",lt.addEventListener("click",()=>{a="live",R(!0)}),ze.append(Xe,lt),G.append(K,O,te,ae,Ae,ge,we,ke,ze),s.appendChild(G),L=null},R=F=>{C(),s.replaceChildren();const Y=ps(t.currentStage,n,i),V=Ir(t,n,i);m=new Ih(_(),M(t.currentStage),i,n,t.currentStage*97+1337),m.autoCastPlayer=c,d=F,u=!1,h=null,E=0;const G=document.createElement("div");G.className="battle-live-wrap";const K=document.createElement("div");K.className="battle-top-hud tabular-nums";const re=document.createElement("span");re.style.color="#34D399",re.style.fontWeight="800";const ce=document.createElement("strong");ce.style.color="#FEF3C7";const O=document.createElement("span");O.style.color="#FB7185",O.style.fontWeight="800";const Z=document.createElement("div");Z.className="control-group";const j=document.createElement("button");j.type="button",j.className="btn btn-sm",j.textContent=l?"3D":"2D";const ue=document.createElement("button");ue.type="button",ue.className="btn btn-sm",ue.textContent="Exit",ue.addEventListener("click",()=>{d=!1,a="hub",k()}),Z.append(j,ue),K.append(re,ce,O,Z);const te=document.createElement("div");te.className="arena-canvas-wrap";const ae=document.createElement("div");ae.className="battle-floating-left";const Ae=document.createElement("button");Ae.type="button",Ae.className="hud-float-btn",Ae.textContent=d?"||":"▶",Ae.title="Pause / Resume",ae.appendChild(Ae);const ge=document.createElement("div");ge.className="battle-floating-right";const we=document.createElement("button");we.type="button",we.className=`hud-float-btn ${c?"auto-on":""}`,we.textContent=c?"AUTO":"MAN",we.title="Toggle Auto Ultimate Cast";const ke=document.createElement("button");ke.type="button",ke.className="hud-float-btn",ke.textContent=`${t.battleSpeed}x`,ge.append(we,ke);const Te=document.createElement("div");Te.className="arena-overlay",Te.style.display="none",te.append(ae,ge,Te);const ze=()=>{if(g?.destroy(),g=null,p?.destroy(),p=null,te.querySelector("canvas")?.remove(),te.querySelectorAll(".arena-hud-layer, .arena-fx-layer").forEach(P=>P.remove()),l&&m)try{p=new Fx(te,i),te.append(ae,ge,Te),p.syncRoster(m),j.textContent="3D";return}catch{l=!1}const be=document.createElement("canvas");be.className="arena-canvas",te.prepend(be),g=new ec(be,i,t.customUnitAssets),j.textContent="2D"};ze();const Xe=document.createElement("div");Xe.className="battle-ult-dock";const lt=m.units.filter(be=>be.team==="player").sort((be,P)=>be.slot-P.slot),Be=new Map;for(let be=0;be<5;be++){const P=lt.find(H=>H.slot===be);if(!P){const H=document.createElement("div");H.className="ult-card dead",Xe.appendChild(H);continue}const De=r.get(P.unitId),Re=document.createElement("button");Re.type="button",Re.className="ult-card",Re.setAttribute("aria-label",`${P.name} Ultimate`);const We=document.createElement("span");We.className="ult-lv-pill tabular-nums",We.textContent=`Lv${P.level}`;const se=document.createElement("span");se.className="ult-ready-tag",se.textContent="ULT",se.style.display="none",Re.append(We,se),De&&Re.appendChild(un(De,t.customUnitAssets[De.id]));const Ye=document.createElement("div");Ye.className="ult-bars";const Ee=document.createElement("div");Ee.className="ult-bar-track";const Ie=document.createElement("div");Ie.className="ult-hp-fill",Ee.appendChild(Ie);const w=document.createElement("div");w.className="ult-bar-track";const S=document.createElement("div");S.className="ult-en-fill",w.appendChild(S),Ye.append(Ee,w),Re.appendChild(Ye),Re.addEventListener("click",()=>{if(!m||m.finished)return;const H=m.triggerManualUlt(P.uid);H.length>0&&(g?.ingestEvents(H,m),p?.ingestEvents(H,m),Ke()),m.finished&&Te.style.display==="none"&&(d=!1,Ae.textContent="▶",nt())}),Xe.appendChild(Re),Be.set(P.uid,{btn:Re,hpFill:Ie,enFill:S,readyTag:se,unit:P})}const $e=document.createElement("div");$e.className="synergy-bar";for(const be of V.synergies){const P=document.createElement("span");P.className="synergy-chip",P.textContent=be.name,$e.appendChild(P)}G.append(K,te,Xe,$e),s.appendChild(G);const Ke=()=>{if(!m)return;const be=m.units.filter(De=>De.team==="player"&&De.alive).length,P=m.units.filter(De=>De.team==="enemy"&&De.alive).length;re.textContent=`Radiant ${be}/5`,O.textContent=`Dire ${P}/5`,ce.textContent=`S${Y.stage} · ${(n.combat.maxDurationSec-m.timeSec).toFixed(1)}s`;for(const De of Be.values()){const Re=De.unit,We=Re.alive?Math.max(0,Math.min(100,Re.hp/Re.maxHp*100)):0,se=Re.alive?Math.max(0,Math.min(100,Re.energy/Re.maxEnergy*100)):0;De.hpFill.style.width=`${We}%`,De.enFill.style.width=`${se}%`;const Ye=Re.alive&&Re.energy>=Re.maxEnergy&&Re.stunRemainingSec<=0&&Re.frozenRemainingSec<=0;De.btn.classList.toggle("dead",!Re.alive),De.btn.classList.toggle("ult-ready",Ye),De.readyTag.style.display=Ye?"inline-block":"none"}},He=be=>{if(!m)return;be.replaceChildren();const P=document.createElement("div");P.className="control-group",P.style.marginBottom="6px",["damage","heal","taken"].forEach(se=>{const Ye=document.createElement("button");Ye.type="button",Ye.className=`btn btn-sm ${f===se?"btn-primary":""}`,Ye.textContent=se==="damage"?"Damage":se==="heal"?"Healing":"Taken",Ye.addEventListener("click",()=>{f=se,He(be)}),P.appendChild(Ye)});const De=se=>f==="damage"?se.damageDealt:f==="heal"?se.healingDone:se.damageTaken,Re=Math.max(1,...m.units.map(De)),We=document.createElement("div");We.className="telemetry-list";for(const se of m.units){const Ye=De(se),Ee=document.createElement("div");Ee.className="telemetry-row";const Ie=document.createElement("span");Ie.textContent=se.name,Ie.style.color=se.team==="player"?"#6EE7B7":"#FDA4AF",Ie.style.overflow="hidden",Ie.style.textOverflow="ellipsis",Ie.style.whiteSpace="nowrap";const w=document.createElement("div");w.className="telemetry-bar-track";const S=document.createElement("div");S.className="telemetry-bar-fill",S.style.width=`${Math.round(Ye/Re*100)}%`,S.style.background=f==="heal"?"#34D399":se.team==="player"?"#F59E0B":"#F43F5E",w.appendChild(S);const H=document.createElement("span");H.className="tabular-nums",H.style.textAlign="right",H.textContent=Ye.toLocaleString(),Ee.append(Ie,w,H),We.appendChild(Ee)}be.append(P,We)},nt=()=>{if(!m)return;const be=m.winner==="player";Te.className=`arena-overlay ${be?"win":"loss"}`,Te.style.display="flex",Te.replaceChildren();const P=document.createElement("h3");P.textContent=be?"VICTORY!":"DEFEAT";const De=document.createElement("p");if(De.className="muted tabular-nums",De.style.margin="0",De.style.textAlign="center",be){const Ee=Y.stage>t.highestClearedStage,Ie=Y.clearGold+(Ee?Y.firstClearGold:0),w=Y.clearXp,S=Ee?Y.firstClearTickets:0;u||(u=!0,t.gold+=Ie,t.xp+=w,t.tickets+=S,Y.stage>t.highestClearedStage&&(t.highestClearedStage=Y.stage),h=Td(Y.stage,Ti(Date.now()+Y.stage),`drop_s${Y.stage}_${Date.now()}`),t.gearInventory[h.id]=h,e.onStateChanged()),De.textContent=`${m.timeSec.toFixed(1)}s · +${Ie}G · +${w}XP${S>0?` · +${S} Tix`:""}${h?` · ${h.name}`:""}`}else De.textContent=`Defeated at ${m.timeSec.toFixed(1)}s · Level heroes, equip gear, or time your Ults!`;const Re=document.createElement("div");Re.className="post-stats-box",He(Re);const We=document.createElement("div");We.className="control-group";const se=document.createElement("button");se.type="button",se.className="btn btn-sm",se.textContent="Retry",se.addEventListener("click",()=>R(!0));const Ye=document.createElement("button");if(Ye.type="button",Ye.className="btn btn-sm",Ye.textContent="Campaign",Ye.addEventListener("click",()=>{a="hub",k()}),We.append(se,Ye),be){const Ee=document.createElement("button");Ee.type="button",Ee.className="btn btn-emerald btn-sm",Ee.textContent=`Next S${Y.stage+1}`,Ee.addEventListener("click",()=>{t.currentStage+=1,e.onStateChanged(),R(!0)}),We.appendChild(Ee),t.autoNextStage&&window.setTimeout(()=>{x||a!=="live"||(t.currentStage+=1,e.onStateChanged(),R(!0))},1200)}Te.append(P,De,Re,We)};Ae.addEventListener("click",()=>{!m||m.finished||(d=!d,Ae.textContent=d?"||":"▶")}),we.addEventListener("click",()=>{c=!c,m&&(m.autoCastPlayer=c),we.classList.toggle("auto-on",c),we.textContent=c?"AUTO":"MAN"}),ke.addEventListener("click",()=>{t.battleSpeed=t.battleSpeed===1?2:1,ke.textContent=`${t.battleSpeed}x`,e.onStateChanged()}),j.addEventListener("click",()=>{l=!l,ze()}),Ke(),L=be=>{if(m){if(d&&!m.finished){for(E+=be*1e3*t.battleSpeed;E>=n.combat.tickMs&&!m.finished;){const P=m.stepTick();g?.ingestEvents(P,m),p?.ingestEvents(P,m),E-=n.combat.tickMs}Ke(),m.finished&&(d=!1,Ae.textContent="▶",nt())}m.finished&&Te.style.display==="none"&&(d=!1,Ae.textContent="▶",nt()),g?.render(m,be),p?.render(m,be)}}};k();const B=window.setInterval(()=>{if(a==="hub"&&A){const F=Gr(t,Date.now(),n);A.textContent=`${$o(F.elapsedSec)} · +${F.gold.toLocaleString()}G`}},1e3),$=F=>{if(x)return;y===0&&(y=F);const Y=Math.min(.1,(F-y)/1e3);y=F,L?.(Y),T=window.requestAnimationFrame($)};return T=window.requestAnimationFrame($),()=>{x=!0,window.cancelAnimationFrame(T),window.clearInterval(B),C()}}function Hx(s,e){let t=e.units[0]?.id??"axe";const n=()=>{const{state:i,units:r}=e,a=Ds(i.rulesOverrides);e.rules=a,s.replaceChildren();const o=document.createElement("div");o.className="config-grid";const l=document.createElement("section");l.className="panel",l.style.gridColumn="1 / -1";const c=document.createElement("div");c.className="panel-header";const d=document.createElement("h2");d.className="panel-title",d.textContent="Display Layout & Version History";const u=document.createElement("a");u.className="btn btn-sm btn-primary",u.href="./versions/",u.textContent="Open Side-by-Side History (v0.1.0)",c.append(d,u);const h=document.createElement("div");h.className="control-group";const f=document.createElement("button");f.type="button",f.className=`btn btn-sm ${e.wideMode?"btn-arcane":"btn-emerald"}`,f.textContent=e.wideMode?"Layout: Desktop Wide (Switch to Mobile 9:16)":"Layout: Mobile 9:16 Console (Switch to Wide)",f.addEventListener("click",()=>e.onToggleWideMode());const m=document.createElement("span");m.className="muted",m.textContent="Compare current v0.3.0 against v0.1.0 baseline anytime.",h.append(f,m),l.append(c,h);const v=document.createElement("section");v.className="panel";const g=document.createElement("div");g.className="panel-header";const p=document.createElement("h2");p.className="panel-title",p.textContent="Exchange, Pull & Wishlist Balance",g.appendChild(p);const x=document.createElement("div");x.className="control-group",x.style.marginBottom="12px";const T=document.createElement("button");T.type="button",T.className="btn btn-sm",T.textContent="Preset: Standard (100/10/10)",T.addEventListener("click",()=>{i.rulesOverrides.exchangeLadder={R_TO_SR:{cost:100},SR_TO_SSR:{cost:10},SSR_TO_UR:{cost:10}},e.onRulesChanged(),ht("Applied Standard 100/10/10 exchange preset.","success"),n()});const y=document.createElement("button");y.type="button",y.className="btn btn-sm btn-arcane",y.textContent="Preset: Quick Test (10/5/5)",y.addEventListener("click",()=>{i.rulesOverrides.exchangeLadder={R_TO_SR:{cost:10},SR_TO_SSR:{cost:5},SSR_TO_UR:{cost:5}},e.onRulesChanged(),ht("Applied Quick Test 10/5/5 exchange preset.","success"),n()}),x.append(T,y);const E=(De,Re,We,se,Ye)=>{const Ee=document.createElement("label");Ee.className="form-row";const Ie=document.createElement("span");Ie.textContent=De;const w=document.createElement("input");return w.type="number",w.className="num-input",w.value=String(Re),w.step=String(We),w.min=String(se),w.max=String(Ye),Ee.append(Ie,w),{row:Ee,input:w}},A=E("R -> SR Cost (copies)",a.exchange.ladder.R_TO_SR.cost,1,1,9999),_=E("SR -> SSR Cost (copies)",a.exchange.ladder.SR_TO_SSR.cost,1,1,9999),M=E("SSR -> UR Cost (copies)",a.exchange.ladder.SSR_TO_UR.cost,1,1,9999),N=E("Pull Rate R (%)",Number((a.summon.rates.R*100).toFixed(1)),.5,0,100),C=E("Pull Rate SR (%)",Number((a.summon.rates.SR*100).toFixed(1)),.5,0,100),L=E("Pull Rate SSR (%)",Number((a.summon.rates.SSR*100).toFixed(1)),.5,0,100),k=E("Pull Rate UR (%)",Number((a.summon.rates.UR*100).toFixed(1)),.5,0,100),D=E("UR Hard Pity (pulls)",a.summon.pity.urPityThreshold,1,10,300),R=E("Wishlist Focus (%)",Math.round(a.summon.wishlistWeight*100),5,10,100),B=document.createElement("button");B.type="button",B.className="btn btn-emerald",B.textContent="Apply Balance Changes",B.addEventListener("click",()=>{i.rulesOverrides.exchangeLadder={R_TO_SR:{cost:Number(A.input.value)},SR_TO_SSR:{cost:Number(_.input.value)},SSR_TO_UR:{cost:Number(M.input.value)}},i.rulesOverrides.summonRates={R:Math.max(0,Number(N.input.value))/100,SR:Math.max(0,Number(C.input.value))/100,SSR:Math.max(0,Number(L.input.value))/100,UR:Math.max(0,Number(k.input.value))/100},i.rulesOverrides.summonPity={...i.rulesOverrides.summonPity,urPityThreshold:Number(D.input.value)},i.rulesOverrides.wishlistWeight=Number(R.input.value)/100,e.onRulesChanged(),ht("Balance rules updated and normalized.","success"),n()}),v.append(g,x,A.row,_.row,M.row,N.row,C.row,L.row,k.row,D.row,R.row,B);const $=document.createElement("section");$.className="panel";const F=document.createElement("div");F.className="panel-header";const Y=document.createElement("h2");Y.className="panel-title",Y.textContent="Progression, Combat, AFK & Save",F.appendChild(Y);const V=E("Armor Formula K",a.combat.armorFormulaK,5,20,500),G=E("Max Offline AFK (hrs)",a.afk.maxOfflineHours,1,1,72),K=E("Base AFK Gold / Min",a.afk.baseGoldPerMinute,2,5,5e3),re=E("Hero Reset Cost (Gold)",a.progression.resetHeroCostGold,10,0,1e4),ce=E("Sub-Tier (+) Bonus (%)",Math.round(a.progression.subTierMultiplierBonus*100),1,0,50),O=document.createElement("button");O.type="button",O.className="btn btn-emerald",O.textContent="Save Combat / AFK Tuning",O.addEventListener("click",()=>{i.rulesOverrides.combat={...i.rulesOverrides.combat,armorFormulaK:Number(V.input.value)},i.rulesOverrides.afk={...i.rulesOverrides.afk,maxOfflineHours:Number(G.input.value),baseGoldPerMinute:Number(K.input.value)},i.rulesOverrides.resetHeroCostGold=Number(re.input.value),i.rulesOverrides.subTierMultiplierBonus=Number(ce.input.value)/100,e.onRulesChanged(),ht("Progression, combat, and AFK parameters saved.","success"),n()});const Z=document.createElement("div");Z.className="control-group",Z.style.marginTop="12px";const j=document.createElement("button");j.type="button",j.className="btn btn-primary btn-sm",j.textContent="Test Helper: +1h AFK Time",j.addEventListener("click",()=>{i.lastAfkClaimAt-=3600*1e3,e.onStateChanged(),ht("Added +1 hour to AFK Bounty Chest timer.","info")});const ue=document.createElement("button");ue.type="button",ue.className="btn btn-sm",ue.textContent="Export rules.json",ue.addEventListener("click",()=>{const De=new Blob([Ah(a)],{type:"application/json"}),Re=URL.createObjectURL(De),We=document.createElement("a");We.href=Re,We.download="rules.json",We.click(),URL.revokeObjectURL(Re),ht("Downloaded rules.json","success")});const te=document.createElement("button");te.type="button",te.className="btn btn-sm",te.textContent="Reset Rules to Default",te.addEventListener("click",async()=>{await Xo({title:"Reset Balance Rules?",body:"Restores exchange rates, summon odds, wishlist weight, and combat/AFK tuning back to src/config/rules.json defaults.",confirmLabel:"Reset Rules"})&&(i.rulesOverrides={},e.onRulesChanged(),ht("Balance rules restored to defaults.","success"),n())});const ae=document.createElement("button");ae.type="button",ae.className="btn btn-danger btn-sm",ae.textContent="Reset Save Data",ae.addEventListener("click",async()=>{await Xo({title:"Reset All Save Progress?",body:"Clears localStorage progress (heroes, gear, stages, currency, wishlist, and pity counters) and starts fresh.",confirmLabel:"Delete & Reset Save",danger:!0})&&(e.onResetSave(),ht("Save data reset to fresh campaign.","info"),n())}),Z.append(j,ue,te,ae),$.append(F,V.row,G.row,K.row,re.row,ce.row,O,Z);const Ae=document.createElement("section");Ae.className="panel",Ae.style.gridColumn="1 / -1";const ge=document.createElement("div");ge.className="panel-header";const we=document.createElement("h2");we.className="panel-title",we.textContent="Custom Unit Artwork Overrides (Optional URL / Local Path)";const ke=document.createElement("span");ke.className="muted",ke.textContent="3D .glb models load automatically from ./assets/models/<id>.glb; URLs override 2D cards.",ge.append(we,ke);const Te=document.createElement("div");Te.style.display="flex",Te.style.flexWrap="wrap",Te.style.gap="14px",Te.style.alignItems="center";const ze=r.find(De=>De.id===t)??r[0],Xe=i.customUnitAssets[ze.id]??{portraitUrl:"",spriteUrl:""},lt=un(ze,Xe,"lg"),Be=document.createElement("div");Be.style.flex="1",Be.style.minWidth="240px";const $e=document.createElement("select");$e.className="filter-select",$e.style.width="100%",$e.style.marginBottom="8px";for(const De of r){const Re=document.createElement("option");Re.value=De.id,Re.textContent=`${De.name} (${De.rarity})`,Re.selected=De.id===ze.id,$e.appendChild(Re)}$e.addEventListener("change",()=>{t=$e.value,n()});const Ke=document.createElement("input");Ke.type="text",Ke.className="text-input",Ke.placeholder="Portrait URL (https://... or ./assets/axe.png)",Ke.value=Xe.portraitUrl??"",Ke.style.marginBottom="8px";const He=document.createElement("input");He.type="text",He.className="text-input",He.placeholder="2D Arena Sprite URL (optional)",He.value=Xe.spriteUrl??"",He.style.marginBottom="8px";const nt=document.createElement("div");nt.className="control-group";const be=document.createElement("button");be.type="button",be.className="btn btn-emerald btn-sm",be.textContent="Save Unit Art",be.addEventListener("click",()=>{i.customUnitAssets[ze.id]={portraitUrl:Ke.value.trim(),spriteUrl:He.value.trim()},e.onStateChanged(),ht(`Updated custom art for ${ze.name}.`,"success"),n()});const P=document.createElement("button");P.type="button",P.className="btn btn-sm",P.textContent="Use Built-in SVG",P.addEventListener("click",()=>{delete i.customUnitAssets[ze.id],e.onStateChanged(),ht(`Restored built-in SVG art for ${ze.name}.`,"info"),n()}),nt.append(be,P),Be.append($e,Ke,He,nt),Te.append(lt,Be),Ae.append(ge,Te),o.append(l,v,$,Ae),s.appendChild(o)};return n(),()=>{}}let ei="";function zx(s,e){const{state:t,rules:n,units:i}=e,r=Ks(i),a=()=>{s.replaceChildren();const o=el(t),l=Object.values(t.owned).sort((C,L)=>L.level-C.level||L.star-C.star).slice(0,5),c=document.createElement("section");c.className="panel";const d=document.createElement("div");d.className="panel-header";const u=document.createElement("h2");u.className="panel-title",u.textContent=`Resonating Crystal · Sync Lv ${o}`;const h=document.createElement("span");h.className="badge badge-r tabular-nums",h.textContent=`${t.resonatingSlots.filter(Boolean).length}/${n.progression.resonatingSlotCount} Synced`,d.append(u,h);const f=document.createElement("p");f.className="muted",f.style.margin="0 0 8px",f.textContent="Your 5 highest-level Crystal Keepers automatically share Lv "+o+" with heroes slotted below.";const m=document.createElement("div");m.className="squad-deck";for(let C=0;C<5;C++){const L=l[C],k=L?r.get(L.unitId):void 0,D=document.createElement("div");D.className="squad-slot frontline";const R=document.createElement("span");if(R.className="slot-tag",R.textContent=C===4?"Sync Core":`Keeper #${C+1}`,D.appendChild(R),L&&k){D.appendChild(un(k,t.customUnitAssets[k.id],"sm"));const B=document.createElement("strong");B.style.fontSize="0.67rem",B.textContent=k.name;const $=document.createElement("span");$.className="badge badge-ssr tabular-nums",$.textContent=`Lv ${L.level}`,D.append(B,$)}m.appendChild(D)}const v=Object.keys(t.owned).map(C=>r.get(C)).filter(C=>!!C);(!ei||!t.owned[ei])&&(ei=v.find(C=>!t.resonatingSlots.includes(C.id))?.id??v[0]?.id??"");const g=document.createElement("div");g.className="control-group",g.style.marginBottom="10px";const p=document.createElement("select");p.className="filter-select",p.style.flex="1",p.setAttribute("aria-label","Select hero to place in Resonating Crystal");for(const C of v){const L=document.createElement("option");L.value=C.id,L.textContent=`${C.name} (Base Lv ${t.owned[C.id]?.level??1})`,L.selected=C.id===ei,p.appendChild(L)}p.addEventListener("change",()=>{ei=p.value,a()}),g.appendChild(p);const x=document.createElement("div");x.className="crystal-deck",t.resonatingSlots.forEach((C,L)=>{const k=document.createElement("button");k.type="button",k.className="crystal-slot";const D=C?r.get(C):void 0;if(D){k.appendChild(un(D,t.customUnitAssets[D.id],"sm"));const R=document.createElement("strong");R.style.fontSize="0.67rem",R.textContent=D.name;const B=document.createElement("span");B.className="badge badge-r tabular-nums",B.textContent=`Lv ${o}`,k.append(R,B),k.addEventListener("click",()=>{const $=Yl(t,D.id,L,n);$.ok&&e.onStateChanged(),ht($.message,"info"),a()})}else{const R=document.createElement("span");R.className="slot-tag",R.textContent=`Slot #${L+1}`;const B=document.createElement("span");B.className="muted",B.style.fontSize="0.65rem",B.textContent=ei?"+ Sync":"Empty",k.append(R,B),k.addEventListener("click",()=>{if(!ei)return;const $=Yl(t,ei,L,n);$.ok&&e.onStateChanged(),ht($.message,$.ok?"success":"error"),a()})}x.appendChild(k)}),c.append(d,f,m,g,x);const T=document.createElement("section");T.className="panel";const y=document.createElement("div");y.className="panel-header";const E=document.createElement("h2");E.className="panel-title";const A=Object.values(t.gearInventory);E.textContent=`Gear Armory (${A.length} Items)`;const _=document.createElement("span");_.className="muted",_.textContent="Equip in Heroes",y.append(E,_);const M=document.createElement("div");M.style.display="flex",M.style.flexDirection="column",M.style.gap="7px";const N=qo(t);for(const C of A){const L=ia(C,n),k=N.get(C.id),D=k?r.get(k):void 0,R=document.createElement("div");R.className="exchange-card";const B=document.createElement("div");B.style.display="flex",B.style.justifyContent="space-between",B.style.alignItems="center";const $=document.createElement("strong");$.style.fontSize="0.8rem",$.textContent=`${C.name} · ${C.slot.toUpperCase()} Lv ${C.level}/${n.gear.maxLevel}`;const F=document.createElement("span");F.className="badge badge-ssr",F.textContent=C.rarity.toUpperCase(),B.append($,F);const Y=[];L.hp&&Y.push(`+${L.hp} HP`),L.atk&&Y.push(`+${L.atk} ATK`),L.def&&Y.push(`+${L.def} DEF`),L.spd&&Y.push(`+${L.spd} SPD`),L.critChance&&Y.push(`+${Math.round(L.critChance*100)}% CRIT`),D&&Y.push(`On ${D.name}`);const V=document.createElement("div");V.style.display="flex",V.style.justifyContent="space-between",V.style.alignItems="center",V.style.gap="8px";const G=document.createElement("span");G.className="muted tabular-nums",G.textContent=Y.join(" · ");const K=Yo(C.level,n),re=document.createElement("button");re.type="button",re.className="btn btn-primary btn-sm",re.disabled=C.level>=n.gear.maxLevel||t.gold<K,re.textContent=C.level>=n.gear.maxLevel?"Max":`Enhance (${K.toLocaleString()}G)`,re.addEventListener("click",()=>{const ce=Ed(t,C.id,n);ce.ok&&e.onStateChanged(),ht(ce.message,ce.ok?"success":"error"),a()}),V.append(G,re),R.append(B,V),M.appendChild(R)}T.append(y,M),s.append(c,T)};return a(),()=>{}}function Vx(s,e,t){s.replaceChildren();const n=document.createElement("div");n.className="hero-3d-stage",s.appendChild(n);let i;try{i=new Lu({antialias:!0,alpha:!0})}catch{return s.replaceChildren(un(e,t,"lg")),()=>{}}const r=Math.max(200,n.clientWidth||240),a=Math.max(200,n.clientHeight||220),o=new nu,l=new Xt(36,r/a,.1,30);l.position.set(0,1.45,3.65),l.lookAt(0,.92,0),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(r,a),i.shadowMap.enabled=!0,n.appendChild(i.domElement);const c=new gu("#e0e7ff","#1e1b4b",1.3),d=new Tl("#fde68a",2);d.position.set(2.5,4.2,3.2);const u=new Qr(e.visual.glow,4,9);u.position.set(-2,2.2,-1.8),o.add(c,d,u);const h=new St(new aa(.75,.88,.14,24),new An({color:"#1e293b",roughness:.4,metalness:.7}));h.position.y=-.07;const f=new St(new Ws(.68,.77,28),new bn({color:e.visual.glow,side:Zt}));f.rotation.x=-Math.PI/2,f.position.y=.005,o.add(h,f);const m=new pn;o.add(m);let v=null;const g=new Map;let p="Idle",x=!1,T=0,y=!1,E=0,A=!0;const _=D=>{if(!v)return;const R=g.get(D);if(!R)return;const B=g.get(p);if(B&&B!==R&&B.fadeOut(.15),p=D,R.reset(),D==="Attack"){R.setLoop(dl,1);const $=F=>{F.action===R&&(v?.removeEventListener("finished",$),_("Idle"))};v.addEventListener("finished",$)}else R.setLoop(ul,1/0);R.fadeIn(.1).play()},M=document.createElement("div");M.className="hero-3d-controls",["Idle","Attack","Victory"].forEach(D=>{const R=document.createElement("button");R.type="button",R.className="btn btn-sm",R.textContent=D,R.addEventListener("click",()=>_(D)),M.appendChild(R)}),s.appendChild(M);const N=()=>{y=!1};n.addEventListener("pointerdown",D=>{y=!0,A=!1,E=D.clientX}),window.addEventListener("pointerup",N),n.addEventListener("pointermove",D=>{if(!y)return;const R=D.clientX-E;E=D.clientX,m.rotation.y+=R*.015}),Du(e).then(D=>{if(!x&&(m.add(D.root),D.animations.length>0)){v=new vu(D.root);for(const R of D.animations)g.set(R.name,v.clipAction(R));_("Idle")}});const C=new ResizeObserver(()=>{const D=n.clientWidth,R=n.clientHeight;D<=0||R<=0||(l.aspect=D/R,l.updateProjectionMatrix(),i.setSize(D,R))});C.observe(n);let L=performance.now();const k=D=>{if(x)return;const R=Math.min(.08,(D-L)/1e3);L=D,A&&(m.rotation.y+=R*.45),v&&v.update(R),i.render(o,l),T=window.requestAnimationFrame(k)};return T=window.requestAnimationFrame(k),()=>{x=!0,window.cancelAnimationFrame(T),window.removeEventListener("pointerup",N),C.disconnect(),i.dispose()}}let Gi=0,Hi="axe",wr=!1,Cr="ALL",Rr="ALL",Ts=!1,zi=null;function Wx(s,e,t,n){const{state:i,rules:r}=t,a=i.owned[e.id];if(!a)return;const o=document.createElement("div");o.className="modal-backdrop",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true");const l=document.createElement("div");l.className="modal-card";const c=document.createElement("h3");c.textContent=`${e.name} · ${s.toUpperCase()} Gear`;const d=document.createElement("p");d.className="muted",d.textContent="Equip or enhance gear for this slot.";const u=document.createElement("div");u.style.display="flex",u.style.flexDirection="column",u.style.gap="8px";const h=qo(i),f=a.gear[s],m=Object.values(i.gearInventory).filter(p=>p.slot===s);if(m.length===0){const p=document.createElement("p");p.className="muted",p.textContent="No gear for this slot yet. Clear campaign stages or claim 15m+ AFK chests!",u.appendChild(p)}else for(const p of m){const x=ia(p,r),T=f===p.id,y=h.get(p.id),E=document.createElement("div");E.className="exchange-card";const A=document.createElement("div");A.style.display="flex",A.style.justifyContent="space-between",A.style.alignItems="center";const _=document.createElement("strong");_.textContent=`${p.name} (Lv ${p.level}/${r.gear.maxLevel})`;const M=document.createElement("span");M.className="badge badge-ssr",M.textContent=p.rarity.toUpperCase(),A.append(_,M);const N=[];x.hp&&N.push(`+${x.hp} HP`),x.atk&&N.push(`+${x.atk} ATK`),x.def&&N.push(`+${x.def} DEF`),x.spd&&N.push(`+${x.spd} SPD`),x.critChance&&N.push(`+${Math.round(x.critChance*100)}% CRIT`);const C=document.createElement("div");C.className="muted tabular-nums",C.textContent=N.join(" · ")+(y&&y!==e.id?` (On ${y})`:"");const L=document.createElement("div");if(L.className="control-group",T){const R=document.createElement("button");R.type="button",R.className="btn btn-sm",R.textContent="Unequip",R.addEventListener("click",()=>{const B=sh(i,e.id,s);B.ok&&t.onStateChanged(),ht(B.message,"info"),o.remove(),n()}),L.appendChild(R)}else{const R=document.createElement("button");R.type="button",R.className="btn btn-emerald btn-sm",R.textContent="Equip",R.addEventListener("click",()=>{const B=ih(i,e.id,p.id);B.ok&&t.onStateChanged(),ht(B.message,B.ok?"success":"error"),o.remove(),n()}),L.appendChild(R)}const k=Yo(p.level,r),D=document.createElement("button");D.type="button",D.className="btn btn-primary btn-sm",D.disabled=p.level>=r.gear.maxLevel||i.gold<k,D.textContent=p.level>=r.gear.maxLevel?"Max Level":`Enhance (${k.toLocaleString()}G)`,D.addEventListener("click",()=>{const R=Ed(i,p.id,r);R.ok&&t.onStateChanged(),ht(R.message,R.ok?"success":"error"),o.remove(),n()}),L.appendChild(D),E.append(A,C,L),u.appendChild(E)}const v=document.createElement("div");v.className="modal-actions";const g=document.createElement("button");g.type="button",g.className="btn",g.textContent="Close",g.addEventListener("click",()=>o.remove()),v.appendChild(g),l.append(c,d,u,v),o.appendChild(l),o.addEventListener("click",p=>{p.target===o&&o.remove()}),document.body.appendChild(o)}function Xx(s,e){const t=document.createElement("div");t.className="modal-backdrop",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true");const n=document.createElement("div");n.className="modal-card";const i=document.createElement("h3");i.textContent=`${s.name} · 3D Model Viewer`;const r=document.createElement("div"),a=Vx(r,s,e.state.customUnitAssets[s.id]),o=document.createElement("div");o.className="modal-actions";const l=document.createElement("button");l.type="button",l.className="btn",l.textContent="Close";const c=()=>{a(),t.remove()};l.addEventListener("click",c),o.appendChild(l),n.append(i,r,o),t.appendChild(n),t.addEventListener("click",d=>{d.target===t&&c()}),document.body.appendChild(t)}function $x(s,e){const{state:t,rules:n,units:i}=e,r=Ks(i);r.has(Hi)||(Hi=i[0]?.id??"axe");const a=(l,c)=>{const d=document.createElement("section");d.className="panel";const u=t.owned[l.id],h=u?Yi(t,l.id,n):1,f=u?.star??1,m=u?.subTier??0,v=u?Ko(u,t.gearInventory,n):void 0,g=ri(l,h,f,n,m,v),p=new Set(Zo(l,h,f).map(G=>G.id)),x=document.createElement("div");x.className="panel-header";const T=document.createElement("div");if(!e.wideMode&&wr){const G=document.createElement("button");G.type="button",G.className="btn btn-sm",G.style.marginBottom="6px",G.textContent="‹ Back to Heroes",G.addEventListener("click",()=>{wr=!1,c()}),T.appendChild(G)}const y=document.createElement("h2");y.className="panel-title",y.textContent=l.name;const E=document.createElement("div");E.className="muted tabular-nums",E.textContent=`${l.title} · ${u?`${qi(f,m)} · Lv ${h}/${Qo(f,n,m)} · Copies: ${u.copies}`:"Locked"}`,T.append(y,E);const A=document.createElement("div");A.className="control-group",A.append(jl(l.primaryAttr),Qa(l.rarity),Uh(l.role,l.range)),x.append(T,A);const _=document.createElement("div");_.className="hero-stage-gear-wrap";const M=document.createElement("div");M.className="gear-col";const N=document.createElement("div");N.className="gear-col";const C=G=>{const K=document.createElement("button");K.type="button";const re=u?.gear?.[G],ce=re?t.gearInventory[re]:void 0;K.className=`gear-slot-card ${ce?`gear-${ce.rarity}`:""}`,K.disabled=!u;const O=document.createElement("span");O.className="slot-tag",O.textContent=G;const Z=document.createElement("strong");Z.textContent=ce?ce.name:"Empty";const j=document.createElement("span");return j.className="muted tabular-nums",j.textContent=ce?`Lv ${ce.level}`:"+ Equip",K.append(O,Z,j),K.addEventListener("click",()=>Wx(G,l,e,c)),K};M.append(C("weapon"),C("helm")),N.append(C("armor"),C("boots"));const L=document.createElement("div");if(L.className="hero-art-stage",zi){const G=document.createElement("div");G.className="stat-gain-pop",G.textContent=zi,L.appendChild(G),zi=null}L.appendChild(Bh(l,t.customUnitAssets[l.id]));const k=document.createElement("button");k.type="button",k.className="btn btn-sm",k.textContent="View 3D Model",k.addEventListener("click",()=>Xx(l,e)),L.appendChild(k),_.append(M,L,N);const D=document.createElement("div");D.className="dota-attr-strip tabular-nums";const R=[{key:"str",label:"STR",base:l.dotaAttrs.str,gain:l.dotaAttrs.strGain},{key:"agi",label:"AGI",base:l.dotaAttrs.agi,gain:l.dotaAttrs.agiGain},{key:"int",label:"INT",base:l.dotaAttrs.int,gain:l.dotaAttrs.intGain}];for(const G of R){const K=document.createElement("div"),re=l.primaryAttr===G.key||l.primaryAttr==="uni";K.className=`dota-attr-cell ${re?"primary":""}`;const ce=Math.round(G.base+(h-1)*G.gain*.45);K.innerHTML=`<strong>${G.label} ${ce}</strong><div class="muted" style="font-size:0.64rem">+${G.gain.toFixed(1)}/lv</div>`,D.appendChild(K)}const B=document.createElement("div");if(B.className="control-group",B.style.marginBottom="8px",u){const G=document.createElement("button");G.type="button",G.className="btn btn-arcane btn-sm",G.textContent=`Assign Slot #${Gi+1}`,G.addEventListener("click",()=>{const ae=t.squad[Gi],Ae=t.squad.indexOf(l.id);Ae!==-1&&(t.squad[Ae]=ae??null),t.squad[Gi]=l.id,e.onStateChanged(),ht(`${l.name} assigned to Slot #${Gi+1}.`,"success"),c()});const K=document.createElement("button");K.type="button",K.className="btn btn-sm",K.textContent="Auto-Equip",K.addEventListener("click",()=>{const ae=rh(t,l.id,n);ae.ok&&e.onStateChanged(),ht(ae.message,ae.ok?"success":"info"),c()});const re=jo(u.level,n),ce=document.createElement("button");ce.type="button",ce.className="btn btn-emerald btn-sm",ce.textContent=`Lv +1 (${re.gold}G/${re.xp}XP)`,ce.addEventListener("click",()=>{const ae=ri(l,u.level,u.star,n,u.subTier,v),Ae=Zl(t,l.id,1,n);if(Ae.ok){const ge=ri(l,u.level,u.star,n,u.subTier,v);zi=`+${ge.maxHp-ae.maxHp} HP · +${ge.atk-ae.atk} ATK · +${ge.def-ae.def} DEF`,e.onStateChanged()}ht(Ae.message,Ae.ok?"success":"error"),c()});const O=document.createElement("button");O.type="button",O.className="btn btn-sm",O.textContent="Lv +5",O.addEventListener("click",()=>{const ae=ri(l,u.level,u.star,n,u.subTier,v),Ae=Zl(t,l.id,5,n);if(Ae.ok){const ge=ri(l,u.level,u.star,n,u.subTier,v);zi=`+${ge.maxHp-ae.maxHp} HP · +${ge.atk-ae.atk} ATK · +${ge.def-ae.def} DEF`,e.onStateChanged()}ht(Ae.message,Ae.ok?"success":"error"),c()});const Z=Jo(l.rarity,u.star,u.subTier,n),j=document.createElement("button");j.type="button",j.className="btn btn-primary btn-sm",j.textContent=Z?`Ascend ${qi(Z.nextStar,Z.nextSubTier)} (${u.copies}/${Z.copiesNeeded})`:`Max ${qi(u.star,u.subTier)}`,j.disabled=!Z||u.copies<Z.copiesNeeded,j.addEventListener("click",()=>{const ae=lh(t,l.id,n,i);ae.ok&&e.onStateChanged(),ht(ae.message,ae.ok?"success":"error"),c()});const ue=n.progression.resetHeroCostGold,te=document.createElement("button");te.type="button",te.className="btn btn-sm",te.textContent=ue===0?"Reset Lv (Free)":`Reset (${ue}G)`,te.disabled=u.level<=1&&!Object.values(u.gear).some(Boolean),te.addEventListener("click",async()=>{if(!await Xo({title:`Reset ${l.name}?`,body:"Restores 100% of spent Gold and Hero XP and unequips gear back to inventory (keeps Stars & Copies).",confirmLabel:"Reset & Refund"}))return;const Ae=ch(t,l.id,n);Ae.ok&&e.onStateChanged(),ht(Ae.message,Ae.ok?"success":"error"),c()}),B.append(G,K,ce,O,j,te)}const $=document.createElement("div");$.className="stat-grid tabular-nums";const F=[["HP",g.maxHp.toLocaleString()],["ATK",g.atk.toLocaleString()],["DEF",g.def.toLocaleString()],["SPD",g.spd.toLocaleString()],["Crit Rate",`${Math.round(g.critChance*100)}%`],["Crit Mult",`${g.critMult.toFixed(2)}x`],["Energy",`${g.energyGain.toFixed(2)}x`],["Power",g.combatPower.toLocaleString()]];for(const[G,K]of F){const re=document.createElement("div");re.className="stat-box";const ce=document.createElement("span");ce.className="muted",ce.textContent=G;const O=document.createElement("strong");O.textContent=K,re.append(ce,O),$.appendChild(re)}const Y=document.createElement("h3");Y.className="panel-title",Y.style.marginTop="10px",Y.textContent=`Dota 2 Skills (${p.size}/${l.skills.length})`;const V=document.createElement("div");V.className="skill-list";for(const G of l.skills){const K=u?p.has(G.id):!1,re=document.createElement("div");re.className=`skill-item ${K?"":"locked"}`;const ce=document.createElement("div");ce.className="skill-head";const O=document.createElement("span");O.className="skill-name",O.textContent=G.name;const Z=document.createElement("span");Z.className=K?"badge badge-r":"badge badge-spike",Z.textContent=K?"Unlocked":`Lv ${G.unlockLevel} · ★${G.unlockStar}`,ce.append(O,Z);const j=document.createElement("p");j.className="skill-desc",j.textContent=G.description,re.append(ce,j),V.appendChild(re)}return d.append(x,_,D,B,$,Y,V),d},o=()=>{s.replaceChildren();const l=r.get(Hi)??i[0];if(!e.wideMode&&wr){s.appendChild(a(l,o));return}const c=document.createElement("section");c.className="panel";const d=document.createElement("div");d.className="panel-header";const u=document.createElement("h2");u.className="panel-title",u.textContent="5v5 Active Formation",d.appendChild(u);const h=document.createElement("div");h.className="squad-deck",t.squad.forEach((_,M)=>{const N=n.frontlineSlots.includes(M),C=document.createElement("button");C.type="button",C.className=`squad-slot ${N?"frontline":"backline"} ${Gi===M?"selected":""}`;const L=document.createElement("span");L.className="slot-tag",L.textContent=N?`F${M+1}`:`B${M+1}`,C.appendChild(L);const k=_?r.get(_):void 0;if(k){C.appendChild(un(k,t.customUnitAssets[k.id],"sm"));const D=document.createElement("strong");D.style.fontSize="0.62rem",D.textContent=k.name,C.appendChild(D)}else{const D=document.createElement("span");D.className="muted",D.textContent="Empty",C.appendChild(D)}C.addEventListener("click",()=>{Gi=M,_&&(Hi=_),o()}),h.appendChild(C)}),c.append(d,h);const f=document.createElement("div");f.className="roster-layout";const m=document.createElement("section");m.className="panel";const v=document.createElement("div");v.className="panel-header";const g=document.createElement("h2");g.className="panel-title",g.textContent=`Hero Roster (${Object.keys(t.owned).length}/${i.length})`,v.appendChild(g);const p=document.createElement("div");p.className="filter-bar";const x=document.createElement("div");x.className="attr-filter-pills",["ALL","str","agi","int","uni"].forEach(_=>{const M=document.createElement("button");M.type="button",M.className=`attr-pill-btn ${Cr===_?"active":""}`,M.textContent=_==="ALL"?"ALL":_.toUpperCase(),M.addEventListener("click",()=>{Cr=_,o()}),x.appendChild(M)});const T=document.createElement("select");T.className="filter-select",T.setAttribute("aria-label","Filter by rarity"),["ALL","R","SR","SSR","UR"].forEach(_=>{const M=document.createElement("option");M.value=_,M.textContent=_==="ALL"?"All Rarities":_,M.selected=Rr===_,T.appendChild(M)}),T.addEventListener("change",()=>{Rr=T.value,o()});const y=document.createElement("button");y.type="button",y.className=Ts?"btn btn-sm btn-emerald":"btn btn-sm",y.textContent=Ts?"Owned Only":"All 30",y.addEventListener("click",()=>{Ts=!Ts,o()}),p.append(x,T,y);const E=i.filter(_=>!(Cr!=="ALL"&&_.primaryAttr!==Cr||Rr!=="ALL"&&_.rarity!==Rr||Ts&&!t.owned[_.id])),A=document.createElement("div");A.className="hero-grid";for(const _ of E){const M=t.owned[_.id],N=document.createElement("button");N.type="button",N.className=`hero-card rarity-${_.rarity} ${Hi===_.id?"selected":""} ${M?"":"locked"}`,N.appendChild(un(_,t.customUnitAssets[_.id]));const C=document.createElement("div");C.className="hero-card-meta",C.append(Qa(_.rarity),jl(_.primaryAttr));const L=document.createElement("div");L.className="hero-card-name",L.textContent=_.name;const k=document.createElement("div");if(k.className="hero-card-meta tabular-nums",M){const D=Yi(t,_.id,n),R=document.createElement("span");R.textContent=`Lv${D}`;const B=document.createElement("span");B.className="star-row",B.textContent=Dh(M.star,M.subTier),k.append(R,B)}else{const D=document.createElement("span");D.className="muted",D.textContent="Locked",k.appendChild(D)}N.append(C,L,k),N.addEventListener("click",()=>{Hi=_.id,zi=null,e.wideMode||(wr=!0),o()}),A.appendChild(N)}m.append(v,p,A),f.appendChild(m),e.wideMode&&f.appendChild(a(l,o)),s.append(c,f)};return o(),()=>{}}const Lr={R:0,SR:1,SSR:2,UR:3};function Kx(s,e){const t=e.next(),n=s.UR,i=n+s.SSR,r=i+s.SR;return t<n?"UR":t<i?"SSR":t<r?"SR":"R"}function qx(s,e){const t=s.SR+s.SSR+s.UR;if(t<=0)return"SR";const n=e.next()*t;return n<s.UR?"UR":n<s.UR+s.SSR?"SSR":"SR"}function Rl(s,e,t,n=null){const i=s.owned[e.id];if(!i)return s.owned[e.id]={unitId:e.id,level:1,star:1,subTier:0,copies:0,gear:na()},{unit:e,rarity:e.rarity,status:"new",shardsGranted:0,pityTriggered:n};if(ah(e.rarity,i.star,i.subTier??0,t)){const r=t.summon.overflowShardsByRarity[e.rarity];return s.shards+=r,{unit:e,rarity:e.rarity,status:"overflow_shards",shardsGranted:r,pityTriggered:n}}return i.copies+=1,{unit:e,rarity:e.rarity,status:"copy",shardsGranted:0,pityTriggered:n}}function bd(s,e,t,n,i=Ti()){const r=e===10?t.summon.ticketCostTen:t.summon.ticketCostSingle;if(s.tickets<r)return{ok:!1,message:`Need ${r} Summon Ticket${r>1?"s":""}.`,results:[]};const a={R:n.filter(c=>c.rarity==="R"),SR:n.filter(c=>c.rarity==="SR"),SSR:n.filter(c=>c.rarity==="SSR"),UR:n.filter(c=>c.rarity==="UR")};s.tickets-=r;const o=[];let l=!1;for(let c=0;c<e;c++){s.pity.totalPulls+=1,s.pity.sinceSr+=1,s.pity.sinceSsr+=1,s.pity.sinceUr+=1;let d,u=null;s.pity.sinceUr>=t.summon.pity.urPityThreshold?(d="UR",u="UR"):s.pity.sinceSsr>=t.summon.pity.ssrPityThreshold?(d="SSR",u="SSR"):s.pity.sinceSr>=t.summon.pity.srOrHigherEvery||e===10&&c===9&&!l?(d=qx(t.summon.rates,i),u=d==="UR"?"UR":d==="SSR"?"SSR":"SR"):d=Kx(t.summon.rates,i),Lr[d]>=Lr.SR&&(s.pity.sinceSr=0,l=!0),Lr[d]>=Lr.SSR&&(s.pity.sinceSsr=0),d==="UR"&&(s.pity.sinceUr=0);const h=a[d].length>0?a[d]:n;let f;if(d!=="R"){const m=s.wishlist[d]??[],v=h.filter(g=>m.includes(g.id));v.length>0&&i.next()<t.summon.wishlistWeight?f=i.pick(v):f=i.pick(h)}else f=i.pick(h);o.push(Rl(s,f,t,u))}return{ok:!0,message:`Summoned ${e} hero card${e>1?"s":""}.`,results:o}}function Uu(s,e,t){const n=new Map(t.map(r=>[r.id,r]));let i=0;for(const r of Object.values(s.owned)){const a=n.get(r.unitId);a&&a.rarity===e&&(i+=Math.max(0,r.copies))}return i}function Yx(s,e,t,n,i=Ti(),r){const a=t.exchange.ladder[e],o=Uu(s,a.from,n);if(o<a.cost)return{ok:!1,message:`Need ${a.cost} spare ${a.from} copies (have ${o}).`,results:[]};const l=new Map(n.map(m=>[m.id,m])),c=Object.values(s.owned).filter(m=>l.get(m.unitId)?.rarity===a.from&&m.copies>0).sort((m,v)=>{const g=s.squad.includes(m.unitId)?1:0,p=s.squad.includes(v.unitId)?1:0;return g!==p?g-p:v.copies!==m.copies?v.copies-m.copies:m.unitId.localeCompare(v.unitId)});let d=a.cost;for(const m of c){if(d<=0)break;const v=Math.min(m.copies,d);m.copies-=v,d-=v}const u=n.filter(m=>m.rarity===a.to),h=r?u.find(m=>m.id===r):void 0,f=[];for(let m=0;m<a.output;m++){const v=h??i.pick(u);f.push(Rl(s,v,t,null))}return{ok:!0,message:`Exchanged ${a.cost} ${a.from} copies for ${a.output} ${a.to} hero card!`,results:f}}function Zx(s,e,t,n,i=Ti(),r){const a=t.exchange.shardShop[e];if(s.shards<a)return{ok:!1,message:`Need ${a} Arcane Shards (have ${s.shards}).`};if(s.shards-=a,e==="TICKET")return s.tickets+=1,{ok:!0,message:"Redeemed 1 Summon Ticket."};const o=n.filter(d=>d.rarity===e),l=i.pick(o),c=Rl(s,l,t,null);return{ok:!0,message:`Crafted ${l.name} (${l.rarity})!`,result:c}}function Jx(s,e,t){const n=Math.max(1,Math.floor(e)),i=n*t.summon.goldPerTicket;return s.gold<i?{ok:!1,message:`Need ${i} Gold for ${n} ticket(s).`}:(s.gold-=i,s.tickets+=n,{ok:!0,message:`Purchased ${n} Summon Ticket${n>1?"s":""}.`})}let Vi=[];function Qx(s,e){const{state:t,rules:n,units:i}=s,r=document.createElement("div");r.className="modal-backdrop",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true");const a=document.createElement("div");a.className="modal-card";const o=document.createElement("h3");o.textContent=`Summon Wishlist (${Math.round(n.summon.wishlistWeight*100)}% Focus)`;const l=document.createElement("p");l.className="muted",l.textContent=`Pick up to ${n.summon.wishlistLimits.SR} SR, ${n.summon.wishlistLimits.SSR} SSR, and ${n.summon.wishlistLimits.UR} UR heroes.`;const c=document.createElement("div");c.style.display="flex",c.style.flexDirection="column",c.style.gap="10px";const d=()=>{c.replaceChildren(),["SR","SSR","UR"].forEach(f=>{const m=n.summon.wishlistLimits[f],v=t.wishlist[f],g=document.createElement("div");g.className="exchange-card";const p=document.createElement("strong");p.className="tabular-nums",p.textContent=`${f} Wishlist (${v.length}/${m})`;const x=document.createElement("div");x.className="wishlist-chips";for(const T of i.filter(y=>y.rarity===f)){const y=v.includes(T.id),E=document.createElement("button");E.type="button",E.className=`btn btn-sm ${y?"btn-primary":""}`,E.textContent=T.name,E.addEventListener("click",()=>{if(y)t.wishlist[f]=v.filter(A=>A!==T.id);else if(v.length<m)t.wishlist[f]=[...v,T.id];else{ht(`${f} Wishlist limit is ${m}. Deselect one first.`,"error");return}s.onStateChanged(),d()}),x.appendChild(E)}g.append(p,x),c.appendChild(g)})};d();const u=document.createElement("div");u.className="modal-actions";const h=document.createElement("button");h.type="button",h.className="btn btn-emerald",h.textContent="Save Wishlist",h.addEventListener("click",()=>{r.remove(),e()}),u.appendChild(h),a.append(o,l,c,u),r.appendChild(a),r.addEventListener("click",f=>{f.target===r&&(r.remove(),e())}),document.body.appendChild(r)}function jx(s,e){const{state:t,rules:n,units:i}=e,r=new Map(i.map(o=>[o.id,o])),a=()=>{s.replaceChildren();const o=document.createElement("div");o.className="summon-layout";const l=document.createElement("section");l.className="panel";const c=document.createElement("div");c.className="panel-header";const d=document.createElement("h2");d.className="panel-title",d.textContent="Ancient Summon Altar";const u=document.createElement("span");u.className="badge badge-sr tabular-nums",u.textContent=`Tickets: ${t.tickets}`,c.append(d,u);const h=document.createElement("div");h.className="wishlist-box";const f=document.createElement("div");f.style.display="flex",f.style.justifyContent="space-between",f.style.alignItems="center",f.style.gap="8px";const m=document.createElement("strong");m.style.fontSize="0.84rem",m.textContent=`Hero Wishlist (${Math.round(n.summon.wishlistWeight*100)}% Focus on SR/SSR/UR pulls)`;const v=document.createElement("button");v.type="button",v.className="btn btn-sm btn-primary",v.textContent="Edit Wishlist",v.addEventListener("click",()=>Qx(e,a)),f.append(m,v);const g=document.createElement("div");g.className="wishlist-chips";const p=[...t.wishlist.UR,...t.wishlist.SSR,...t.wishlist.SR];if(p.length===0){const O=document.createElement("span");O.className="muted",O.textContent="No wishlist heroes selected — pulls draw uniformly across all heroes.",g.appendChild(O)}else for(const O of p){const Z=r.get(O);if(!Z)continue;const j=document.createElement("span");j.className=`badge badge-${Z.rarity.toLowerCase()}`,j.textContent=`${Z.rarity} · ${Z.name}`,g.appendChild(j)}h.append(f,g);const x=document.createElement("div");x.className="control-group",x.style.marginBottom="10px",["R","SR","SSR","UR"].forEach(O=>{const Z=document.createElement("span");Z.className=`badge badge-${O.toLowerCase()} tabular-nums`,Z.textContent=`${O}: ${(n.summon.rates[O]*100).toFixed(1)}%`,x.appendChild(Z)});const T=document.createElement("div");T.className="pity-bar-wrap";const y=(O,Z,j,ue)=>{const te=document.createElement("div");te.className="progress-row tabular-nums";const ae=document.createElement("div");ae.style.display="flex",ae.style.justifyContent="space-between";const Ae=document.createElement("span");Ae.textContent=O;const ge=document.createElement("span");ge.textContent=`${Z} / ${j}`,ae.append(Ae,ge);const we=document.createElement("div");we.className="progress-track";const ke=document.createElement("div");return ke.className="progress-fill",ke.style.width=`${Math.min(100,Math.round(Z/Math.max(1,j)*100))}%`,ke.style.background=ue,we.appendChild(ke),te.append(ae,we),te};T.append(y("SR+ Guarantee Pity",t.pity.sinceSr,n.summon.pity.srOrHigherEvery,"#6366F1"),y("SSR Guarantee Pity",t.pity.sinceSsr,n.summon.pity.ssrPityThreshold,"#F59E0B"),y("UR Guarantee Pity",t.pity.sinceUr,n.summon.pity.urPityThreshold,"#F43F5E"));const E=document.createElement("div");E.className="control-group";const A=document.createElement("button");A.type="button",A.className="btn btn-arcane",A.textContent=`Summon 1x (${n.summon.ticketCostSingle} Ticket)`,A.disabled=t.tickets<n.summon.ticketCostSingle,A.addEventListener("click",()=>{const O=bd(t,1,n,i);O.ok&&(Vi=O.results,e.onStateChanged()),ht(O.message,O.ok?"success":"error"),a()});const _=document.createElement("button");_.type="button",_.className="btn btn-primary",_.textContent=`Summon 10x (${n.summon.ticketCostTen} Tickets)`,_.disabled=t.tickets<n.summon.ticketCostTen,_.addEventListener("click",()=>{const O=bd(t,10,n,i);O.ok&&(Vi=O.results,e.onStateChanged()),ht(O.message,O.ok?"success":"error"),a()});const M=document.createElement("button");M.type="button",M.className="btn",M.textContent=`Buy 1 Ticket (${n.summon.goldPerTicket}G)`,M.disabled=t.gold<n.summon.goldPerTicket,M.addEventListener("click",()=>{const O=Jx(t,1,n);O.ok&&e.onStateChanged(),ht(O.message,O.ok?"success":"error"),a()}),E.append(A,_,M);const N=document.createElement("h3");N.className="panel-title",N.style.marginTop="16px",N.textContent=Vi.length>0?"Latest Summon Results":"Pull Results Appear Here";const C=document.createElement("div");C.className="pull-results-grid";for(const O of Vi){const Z=document.createElement("div");Z.className=`hero-card rarity-${O.rarity}`,Z.appendChild(un(O.unit,t.customUnitAssets[O.unit.id]));const j=document.createElement("div");j.className="hero-card-meta",j.appendChild(Qa(O.rarity));const ue=document.createElement("span");ue.className=O.status==="new"?"badge badge-r":O.status==="overflow_shards"?"badge badge-ur":"badge badge-spike",ue.textContent=O.status==="new"?"NEW":O.status==="overflow_shards"?`+${O.shardsGranted} Shards`:"+1 Copy",j.appendChild(ue);const te=document.createElement("div");te.className="hero-card-name",te.textContent=O.unit.name,Z.append(j,te),C.appendChild(Z)}l.append(c,h,x,T,E,N,C);const L=document.createElement("div");L.style.display="flex",L.style.flexDirection="column",L.style.gap="14px";const k=document.createElement("section");k.className="panel";const D=document.createElement("div");D.className="panel-header";const R=document.createElement("h2");R.className="panel-title",R.textContent="Card Exchange Ladder";const B=document.createElement("span");B.className="muted",B.textContent="Uses spare copies only (never base hero)",D.append(R,B);const $=document.createElement("div");$.style.display="flex",$.style.flexDirection="column",$.style.gap="10px";const F=["R_TO_SR","SR_TO_SSR","SSR_TO_UR"];for(const O of F){const Z=n.exchange.ladder[O],j=Uu(t,Z.from,i),ue=document.createElement("div");ue.className="exchange-card";const te=document.createElement("div");te.style.display="flex",te.style.justifyContent="space-between",te.style.alignItems="center";const ae=document.createElement("strong");ae.className="tabular-nums",ae.textContent=`${Z.cost} ${Z.from} Copies -> ${Z.output} ${Z.to} Hero`;const Ae=document.createElement("span");Ae.className="muted tabular-nums",Ae.textContent=`Spare: ${j}/${Z.cost}`,te.append(ae,Ae);const ge=document.createElement("div");ge.style.display="flex",ge.style.gap="8px";const we=document.createElement("select");we.className="filter-select",we.style.flex="1",we.setAttribute("aria-label",`Target ${Z.to} hero`);const ke=document.createElement("option");ke.value="",ke.textContent=`Random ${Z.to} Hero`,we.appendChild(ke);for(const ze of i.filter(Xe=>Xe.rarity===Z.to)){const Xe=document.createElement("option");Xe.value=ze.id,Xe.textContent=ze.name,we.appendChild(Xe)}const Te=document.createElement("button");Te.type="button",Te.className="btn btn-emerald btn-sm",Te.textContent="Exchange",Te.disabled=j<Z.cost,Te.addEventListener("click",()=>{const ze=Yx(t,O,n,i,void 0,we.value||void 0);ze.ok&&(Vi=ze.results,e.onStateChanged()),ht(ze.message,ze.ok?"success":"error"),a()}),ge.append(we,Te),ue.append(te,ge),$.appendChild(ue)}k.append(D,$);const Y=document.createElement("section");Y.className="panel";const V=document.createElement("div");V.className="panel-header";const G=document.createElement("h2");G.className="panel-title",G.textContent="Arcane Shard Shop";const K=document.createElement("span");K.className="badge badge-ur tabular-nums",K.textContent=`Shards: ${t.shards.toLocaleString()}`,V.append(G,K);const re=document.createElement("div");re.style.display="grid",re.style.gridTemplateColumns="repeat(2, 1fr)",re.style.gap="8px";const ce=[{key:"TICKET",label:"1 Summon Ticket"},{key:"SR",label:"Random SR Hero"},{key:"SSR",label:"Random SSR Hero"},{key:"UR",label:"Random UR Hero"}];for(const O of ce){const Z=n.exchange.shardShop[O.key],j=document.createElement("button");j.type="button",j.className="btn",j.style.flexDirection="column",j.style.padding="10px",j.disabled=t.shards<Z;const ue=document.createElement("span");ue.textContent=O.label;const te=document.createElement("span");te.className="muted tabular-nums",te.textContent=`${Z.toLocaleString()} Shards`,j.append(ue,te),j.addEventListener("click",()=>{const ae=Zx(t,O.key,n,i);ae.ok&&(ae.result&&(Vi=[ae.result]),e.onStateChanged()),ht(ae.message,ae.ok?"success":"error"),a()}),re.appendChild(j)}Y.append(V,re),L.append(k,Y),o.append(l,L),s.appendChild(o)};return a(),()=>{}}const Fu=[{id:"summon",label:"Tavern",icon:"✦"},{id:"crystal",label:"Crystal",icon:"◈"},{id:"battle",label:"Campaign",icon:"⚔",center:!0},{id:"squad",label:"Heroes",icon:"🛡"},{id:"config",label:"Config",icon:"⚙"}],Ou="ancient_clash_wide_ui",si=ju;let tn=Ds(),Nt=Ch(tn,si);tn=Ds(Nt.rulesOverrides);let ea="battle",ti=null,Xi=window.localStorage.getItem(Ou)==="1";const Bu=document.getElementById("app");if(!Bu)throw new Error("Missing #app mount root");const Ll=document.createElement("div"),Gu=()=>{Ll.className=`app-shell mobile-frame ${Xi?"wide-mode":""}`.trim()};Gu();const Pl=document.createElement("header");Pl.className="mobile-top-bar";const Il=document.createElement("div");Il.className="top-profile-row";const Nl=document.createElement("div");Nl.className="commander-badge";const kl=document.createElement("div");kl.className="brand-crest";kl.textContent="AC";const Dl=document.createElement("div");Dl.className="commander-meta";const Ul=document.createElement("h1");Ul.className="brand-title";Ul.textContent="Ancient Clash: AFK";const ua=document.createElement("span");ua.className="commander-sub tabular-nums";ua.textContent="Commander Lv 1 · Stage 1";Dl.append(Ul,ua);Nl.append(kl,Dl);const ha=document.createElement("div");ha.className="power-pill";ha.textContent="PWR 0";Il.append(Nl,ha);const Fl=document.createElement("div");Fl.className="resource-strip";const fa=(s,e)=>{const t=document.createElement("div");t.className="res-pill";const n=document.createElement("span");n.className="res-label",n.textContent=s;const i=document.createElement("span");return i.className=`res-value ${e}`,i.textContent="0",t.append(n,i),{pill:t,val:i}},Hu=fa("Gold","res-gold"),zu=fa("XP","res-xp"),Vu=fa("Tix","res-tickets"),Wu=fa("Shd","res-shards");Fl.append(Hu.pill,zu.pill,Vu.pill,Wu.pill);Pl.append(Il,Fl);const Mi=document.createElement("main");Mi.className="main-content";const pa=document.createElement("nav");pa.className="mobile-dock";pa.setAttribute("aria-label","Primary mobile navigation");const Xu=new Map;for(const s of Fu){const e=document.createElement("button");e.type="button",e.className=`mobile-dock-btn ${s.center?"center-tab":""}`.trim();const t=document.createElement("span");t.className="dock-icon",t.textContent=s.icon;const n=document.createElement("span");n.textContent=s.label,e.append(t,n),e.addEventListener("click",()=>Ku(s.id)),pa.appendChild(e),Xu.set(s.id,e)}Ll.append(Pl,Mi,pa);Bu.replaceChildren(Ll);function Pr(s){return s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e4?`${(s/1e3).toFixed(1)}K`:s.toLocaleString()}function $u(){const s=Ir(Nt,tn,si).totalPower,e=Math.max(1,Nt.highestClearedStage+1);ua.textContent=`Cmd Lv ${e} · Stage ${Nt.currentStage}`,ha.textContent=`PWR ${s.toLocaleString()}`,Hu.val.textContent=Pr(Nt.gold),zu.val.textContent=Pr(Nt.xp),Vu.val.textContent=Pr(Nt.tickets),Wu.val.textContent=Pr(Nt.shards);for(const t of Fu)Xu.get(t.id)?.classList.toggle("active",ea===t.id)}function Si(){Ad(Nt,tn),$u()}function ta(){switch(ti&&(ti(),ti=null),$u(),ea){case"battle":ti=Gx(Mi,{state:Nt,rules:tn,units:si,onStateChanged:Si,onNavigateTab:Ku});break;case"squad":ti=$x(Mi,{state:Nt,rules:tn,units:si,wideMode:Xi,onStateChanged:Si});break;case"crystal":ti=zx(Mi,{state:Nt,rules:tn,units:si,onStateChanged:Si});break;case"summon":ti=jx(Mi,{state:Nt,rules:tn,units:si,onStateChanged:Si});break;case"config":ti=Hx(Mi,{state:Nt,rules:tn,units:si,wideMode:Xi,onToggleWideMode:()=>{Xi=!Xi,window.localStorage.setItem(Ou,Xi?"1":"0"),Gu(),ta()},onRulesChanged:()=>{tn=Ds(Nt.rulesOverrides),Si()},onStateChanged:Si,onResetSave:()=>{Nt=Rh(tn,si),tn=Ds(Nt.rulesOverrides),Si(),ta()}});break}}function Ku(s){ea!==s&&(ea=s,ta())}ta();
