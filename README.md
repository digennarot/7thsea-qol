# 7th Sea quality of life improvments - FoundryVTT

![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FLuckyFrico%2F7thsea-qol%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=version&style=for-the-badge&logo=databricks&logoColor=violet&label=Latest%20version%20available&color=violet)
![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/LuckyFrico/7thsea-qol/total?style=for-the-badge&logo=github&color=teal)
![GitHub Downloads (all assets, latest release)](https://img.shields.io/github/downloads/LuckyFrico/7thsea-qol/latest/total?style=for-the-badge&logo=github&label=Downloads%20Latest&color=teal)

A lightweight and modular Quality of Life (QoL) enhancement module for the **7th Sea Second Edition** system on Foundry VTT.  
This project focuses on improving usability, streamlining gameplay, and adding non‑intrusive helpers that respect the original rules and design.

If you want to support my work, feel free to buy me a coffe

<a href="https://www.buymeacoffee.com/LuckyFrico"><img src="https://img.buymeacoffee.com/button-api/?text=Support&emoji=&slug=LuckyFrico&button_colour=FF5F5F&font_colour=ffffff&font_family=Poppins&outline_colour=000000&coffee_colour=FFDD00" /></a>

---

## Features

### **Initiative Tracker**
The directory button opens the system Combat Tracker. Initiative and Raises remain owned by `svnsea2e`; this module does not keep a second actor list or write Raises to actor traits.

### **Chat Integration for Initiative**
The system handles the “Add to Initiative” chat action. This module deliberately does not register a second click handler.

### **Dramatic Wounds Helpers**
The module provides small but impactful helpers around **Dramatic Wounds**, aimed at clarity rather than automation overload.

- Visual and/or structural support for tracking Dramatic Wounds on relevant actors
- Consistent access to Dramatic Wound state during scenes
- Designed to complement, not replace, the GM’s narrative control

<p align="center"> <img src="img/dramatic_wounds_1.png" width="300"> <img src="img/dramatic_wounds_2.png" width="300"> </p>
<p align="center"> <img src="img/dramatic_wounds_3.png" width="300"> </p>

### **Villain Skill Rank Helper**
The system already derives and displays Villain Skill Rank. This module does not add a duplicate sheet field.

### **Enhanced Description Rendering (UUID Links & Inline Rolls)**
The system enriches item descriptions in chat. This module also enriches editable sheet description blocks when those blocks are present, without changing stored data:

- Converts @UUID[…] references into clickable links
- Enables inline rolls ([[1d10]]) inside item descriptions
- Preserves TinyMCE editing
- Does not alter stored data
- Works on all item types

This dramatically improves cross‑referencing between rules, notes, advantages, sorcery, and custom content.

<p align="center"> <img src="img/Descriptions_Enrichment_1.png" width="400"> </p>

### **Sorte Lashes Helper**
A dedicated quality‑of‑life enhancement for Vodacce Strega characters using the Sorte sorcery.
When an actor possesses at least one Sorcery item with sorctype: "sorte" and is of type Player Character or Hero, the module automatically adds a compact and intuitive Lashes tracker to the Sorcery tab of the actor sheet.

- Large, accessible +1 / –1 counter
- Includes an expandable rules summary describing how Lashes work in 7th Sea 2E
- Non‑intrusive: appears only for characters who actually use Sorte
- Designed to complement the GM’s narrative control without automating consequences

<p align="center">
<img src="img/sorte_1.png" width="600">
</p>

### **Advancements tracker**
Add a dedicated form to track acts and player advancements

### **Localization Support**
All module strings are fully localizable.  
Currently supported:

- **English**
- **Italian**
- **French**
- **Spanish**
- **German**

---

## Installation

Paste this URL into Foundry’s “Install Module” dialog: 
[http://github.com/LuckyFrico/7thsea-qol/releases/latest/download/module.json](https://github.com/LuckyFrico/7thsea-qol/releases/latest/download/module.json)

## Compatibility
Requires Foundry VTT 14 and `svnsea2e` 5.7.2 or newer. Runtime verification against Foundry 14.370 is pending; the manifest will declare a verified build only after the clean-world smoke test passes.

![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FLuckyFrico%2F7thsea-qol%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=compatibility.minimum&style=for-the-badge&logo=foundryvirtualtabletop&label=Fondry%20Minimum%20Version&color=orange)
![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FLuckyFrico%2F7thsea-qol%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Fondry%20Verified%20Version&color=orange)

---

System: 
[7th Sea Second Edition (Unofficial)](https://foundryvtt.com/packages/svnsea2e)

## Development checks

Run the focused state tests with `node --test tests/qol-state.test.mjs`. A clean Foundry 14.370 world is still required to verify the manifest's `compatibility.verified` value.
