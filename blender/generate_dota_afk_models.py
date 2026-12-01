"""Generate 30 rigged and animated Dota-inspired AFK Arena 3D hero/creep .glb assets in Blender 5.3.

Usage:
  E:\\Steam\\steamapps\\common\\Blender\\blender.exe --background --python blender/generate_dota_afk_models.py
  Optional: -- --only axe,invoker
"""

import math
import os
import sys
import bpy
import bmesh
from mathutils import Euler, Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
OUT_DIR = os.path.join(PROJECT_ROOT, "public", "assets", "models")


def hex_to_rgba(hex_str: str, alpha: float = 1.0):
    h = hex_str.lstrip("#")
    r = int(h[0:2], 16) / 255.0
    g = int(h[2:4], 16) / 255.0
    b = int(h[4:6], 16) / 255.0
    # sRGB to linear approximation for Blender Principled BSDF
    def lin(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return (lin(r), lin(g), lin(b), alpha)


def make_mat(name: str, hex_color: str, metallic: float = 0.15, roughness: float = 0.55, emit: float = 0.0):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    rgba = hex_to_rgba(hex_color)
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emit > 0.0:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = rgba
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emit
    return mat


def create_mesh_obj(name: str, bm: bmesh.types.BMesh, mat, location=(0.0, 0.0, 0.0)):
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    if mat:
        obj.data.materials.append(mat)
    for poly in mesh.polygons:
        poly.use_smooth = True
    return obj


def bm_box(sx: float, sy: float, sz: float, center=(0, 0, 0), taper_top: float = 1.0, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        scale_t = taper_top if v.co.z > 0 else 1.0
        v.co.x *= sx * scale_t
        v.co.y *= sy * scale_t
        v.co.z *= sz
    if rot != (0, 0, 0):
        bmesh.ops.rotate(bm, verts=bm.verts, matrix=Euler(rot, "XYZ").to_matrix())
    bmesh.ops.translate(bm, verts=bm.verts, vec=Vector(center))
    return bm


def bm_cyl(r1: float, r2: float, depth: float, segs: int = 12, center=(0, 0, 0), rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segs,
        radius1=r1,
        radius2=r2,
        depth=depth,
    )
    if rot != (0, 0, 0):
        bmesh.ops.rotate(bm, verts=bm.verts, matrix=Euler(rot, "XYZ").to_matrix())
    bmesh.ops.translate(bm, verts=bm.verts, vec=Vector(center))
    return bm


def bm_sphere(rx: float, ry: float, rz: float, segs: int = 12, rings: int = 8, center=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    for v in bm.verts:
        v.co.x *= rx
        v.co.y *= ry
        v.co.z *= rz
    bmesh.ops.translate(bm, verts=bm.verts, vec=Vector(center))
    return bm


def bm_torus(major_r: float, minor_r: float, major_segs: int = 20, minor_segs: int = 8, center=(0, 0, 0), rot=(0, 0, 0)):
    bm = bmesh.new()
    for i in range(major_segs):
        theta = 2.0 * math.pi * i / major_segs
        cx = math.cos(theta)
        cy = math.sin(theta)
        for j in range(minor_segs):
            phi = 2.0 * math.pi * j / minor_segs
            r = major_r + minor_r * math.cos(phi)
            z = minor_r * math.sin(phi)
            bm.verts.new((r * cx, r * cy, z))
    bm.verts.ensure_lookup_table()
    for i in range(major_segs):
        ni = (i + 1) % major_segs
        for j in range(minor_segs):
            nj = (j + 1) % minor_segs
            v1 = bm.verts[i * minor_segs + j]
            v2 = bm.verts[ni * minor_segs + j]
            v3 = bm.verts[ni * minor_segs + nj]
            v4 = bm.verts[i * minor_segs + nj]
            bm.faces.new((v1, v2, v3, v4))
    if rot != (0, 0, 0):
        bmesh.ops.rotate(bm, verts=bm.verts, matrix=Euler(rot, "XYZ").to_matrix())
    bmesh.ops.translate(bm, verts=bm.verts, vec=Vector(center))
    return bm


def parent_to_bone(obj, arm_obj, bone_name: str):
    obj.parent = arm_obj
    obj.parent_type = "BONE"
    obj.parent_bone = bone_name
    # Compensate Blender's bone-tail parenting offset so world coordinates align cleanly
    bone = arm_obj.data.bones[bone_name]
    obj.matrix_parent_inverse = (arm_obj.matrix_world @ bone.matrix_local).inverted()
    obj.matrix_parent_inverse.translation -= Vector((0.0, bone.length, 0.0))


def add_bone(edit_bones, name: str, head, tail, parent_name: str | None = None):
    b = edit_bones.new(name)
    b.head = Vector(head)
    b.tail = Vector(tail)
    if parent_name and parent_name in edit_bones:
        b.parent = edit_bones[parent_name]
    return b


def build_armature(name: str, rig_type: str, scale_h: float = 1.0):
    arm_data = bpy.data.armatures.new(f"{name}_Armature")
    arm_obj = bpy.data.objects.new(f"{name}_Rig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm_data.edit_bones
    s = scale_h

    add_bone(eb, "Root", (0, 0, 0), (0, 0, 0.25 * s))

    if rig_type == "siege_cart":
        add_bone(eb, "Chassis", (0, 0, 0.42 * s), (0, 0, 0.85 * s), "Root")
        add_bone(eb, "Arm_Catapult", (0, 0.1 * s, 0.75 * s), (0, -0.55 * s, 1.3 * s), "Chassis")
        for wn, wx, wy in [("Wheel_FL", -0.46, -0.35), ("Wheel_FR", 0.46, -0.35), ("Wheel_BL", -0.46, 0.35), ("Wheel_BR", 0.46, 0.35)]:
            add_bone(eb, wn, (wx * s, wy * s, 0.28 * s), (wx * s, wy * s, 0.48 * s), "Chassis")
    elif rig_type in ("quad_centaur", "wolf", "dragon"):
        add_bone(eb, "Body_Quad", (0, 0.15 * s, 0.78 * s), (0, -0.35 * s, 0.82 * s), "Root")
        add_bone(eb, "Tail", (0, 0.45 * s, 0.78 * s), (0, 0.88 * s, 0.65 * s), "Body_Quad")
        for ln, lx, ly in [("Leg_FL", -0.22, -0.25), ("Leg_FR", 0.22, -0.25), ("Leg_BL", -0.22, 0.32), ("Leg_BR", 0.22, 0.32)]:
            add_bone(eb, ln, (lx * s, ly * s, 0.72 * s), (lx * s, ly * s, 0.05 * s), "Body_Quad")
        if rig_type == "quad_centaur":
            add_bone(eb, "Chest", (0, -0.26 * s, 0.86 * s), (0, -0.26 * s, 1.38 * s), "Body_Quad")
            add_bone(eb, "Head", (0, -0.26 * s, 1.42 * s), (0, -0.26 * s, 1.72 * s), "Chest")
            add_bone(eb, "Arm_L", (-0.28 * s, -0.26 * s, 1.32 * s), (-0.48 * s, -0.35 * s, 0.92 * s), "Chest")
            add_bone(eb, "Arm_R", (0.28 * s, -0.26 * s, 1.32 * s), (0.48 * s, -0.35 * s, 0.92 * s), "Chest")
            add_bone(eb, "Weapon_R", (0.48 * s, -0.35 * s, 0.92 * s), (0.55 * s, -0.75 * s, 1.35 * s), "Arm_R")
            add_bone(eb, "Offhand_L", (-0.48 * s, -0.35 * s, 0.92 * s), (-0.52 * s, -0.58 * s, 1.05 * s), "Arm_L")
        elif rig_type == "wolf":
            add_bone(eb, "Head", (0, -0.45 * s, 0.85 * s), (0, -0.78 * s, 0.82 * s), "Body_Quad")
        else:  # dragon (Jakiro)
            add_bone(eb, "Chest", (0, -0.32 * s, 0.88 * s), (0, -0.52 * s, 1.25 * s), "Body_Quad")
            add_bone(eb, "Head_L", (-0.16 * s, -0.52 * s, 1.25 * s), (-0.24 * s, -0.85 * s, 1.48 * s), "Chest")
            add_bone(eb, "Head_R", (0.16 * s, -0.52 * s, 1.25 * s), (0.24 * s, -0.85 * s, 1.48 * s), "Chest")
            add_bone(eb, "Wing_L", (-0.22 * s, -0.1 * s, 1.05 * s), (-0.95 * s, 0.25 * s, 1.55 * s), "Chest")
            add_bone(eb, "Wing_R", (0.22 * s, -0.1 * s, 1.05 * s), (0.95 * s, 0.25 * s, 1.55 * s), "Chest")
    else:  # humanoid or ogre
        add_bone(eb, "Pelvis", (0, 0, 0.78 * s), (0, 0, 0.94 * s), "Root")
        add_bone(eb, "Chest", (0, 0, 0.94 * s), (0, 0, 1.42 * s), "Pelvis")
        add_bone(eb, "Cape", (0, 0.16 * s, 1.38 * s), (0, 0.26 * s, 0.45 * s), "Chest")
        add_bone(eb, "Leg_L", (-0.15 * s, 0, 0.78 * s), (-0.16 * s, 0, 0.04 * s), "Pelvis")
        add_bone(eb, "Leg_R", (0.15 * s, 0, 0.78 * s), (0.16 * s, 0, 0.04 * s), "Pelvis")
        add_bone(eb, "Arm_L", (-0.27 * s, 0, 1.36 * s), (-0.42 * s, -0.08 * s, 0.92 * s), "Chest")
        add_bone(eb, "Arm_R", (0.27 * s, 0, 1.36 * s), (0.42 * s, -0.08 * s, 0.92 * s), "Chest")
        add_bone(eb, "Weapon_R", (0.42 * s, -0.08 * s, 0.92 * s), (0.45 * s, -0.55 * s, 1.35 * s), "Arm_R")
        add_bone(eb, "Offhand_L", (-0.42 * s, -0.08 * s, 0.92 * s), (-0.46 * s, -0.35 * s, 1.05 * s), "Arm_L")
        if rig_type == "ogre":
            add_bone(eb, "Head_L", (-0.15 * s, 0, 1.42 * s), (-0.18 * s, -0.04 * s, 1.72 * s), "Chest")
            add_bone(eb, "Head_R", (0.15 * s, 0, 1.42 * s), (0.18 * s, -0.04 * s, 1.72 * s), "Chest")
        else:
            add_bone(eb, "Head", (0, 0, 1.42 * s), (0, -0.03 * s, 1.74 * s), "Chest")

    bpy.ops.object.mode_set(mode="OBJECT")
    return arm_obj


def attach_part(arm_obj, bone_name: str, obj_name: str, bm, mat):
    obj = create_mesh_obj(obj_name, bm, mat)
    parent_to_bone(obj, arm_obj, bone_name)
    return obj


def build_weapon_on_bone(arm_obj, bone_name: str, weapon_kind: str, primary_mat, metal_mat, glow_mat, s: float, x_side: float = 0.43):
    x = x_side * s
    y = -0.10 * s
    z = 0.92 * s

    if weapon_kind == "great_axe":
        attach_part(arm_obj, bone_name, "Axe_Haft", bm_cyl(0.03 * s, 0.035 * s, 1.35 * s, 8, (x, y - 0.12 * s, z + 0.15 * s), (0.45, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Axe_Blade_L", bm_box(0.05 * s, 0.36 * s, 0.42 * s, (x, y - 0.34 * s, z + 0.62 * s), 1.35, (0.45, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Axe_Edge", bm_box(0.025 * s, 0.41 * s, 0.44 * s, (x, y - 0.38 * s, z + 0.64 * s), 1.4, (0.45, 0, 0)), glow_mat)
    elif weapon_kind in ("shortsword", "katana", "runeblade", "greatsword"):
        length = 0.85 if weapon_kind == "shortsword" else 1.25 if weapon_kind == "katana" else 1.42
        width = 0.05 if weapon_kind != "greatsword" else 0.11
        attach_part(arm_obj, bone_name, "Sword_Hilt", bm_cyl(0.028 * s, 0.028 * s, 0.25 * s, 8, (x, y - 0.05 * s, z), (0.85, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Sword_Guard", bm_box(0.22 * s, 0.04 * s, 0.04 * s, (x, y - 0.15 * s, z + 0.08 * s), 1.0, (0.85, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Sword_Blade", bm_box(0.025 * s, width * s, length * s, (x, y - 0.48 * s, z + 0.36 * s), 0.35, (0.85, 0, 0)), glow_mat if weapon_kind != "shortsword" else metal_mat)
    elif weapon_kind in ("staff", "frost_staff", "voodoo_staff", "ritual_staff", "ogre_club"):
        r_top = 0.08 if weapon_kind == "ogre_club" else 0.03
        attach_part(arm_obj, bone_name, "Staff_Shaft", bm_cyl(0.028 * s, r_top * s, 1.55 * s, 8, (x, y - 0.12 * s, z + 0.18 * s), (0.35, 0, 0)), metal_mat if weapon_kind != "ogre_club" else primary_mat)
        attach_part(arm_obj, bone_name, "Staff_Orb", bm_sphere(0.11 * s, 0.11 * s, 0.13 * s, 10, 8, (x, y - 0.38 * s, z + 0.88 * s)), glow_mat)
    elif weapon_kind in ("spear", "polearm"):
        attach_part(arm_obj, bone_name, "Spear_Shaft", bm_cyl(0.026 * s, 0.026 * s, 1.75 * s, 8, (x, y - 0.18 * s, z + 0.18 * s), (0.65, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Spear_Tip", bm_cyl(0.075 * s, 0.005 * s, 0.36 * s, 6, (x, y - 0.72 * s, z + 0.88 * s), (0.65, 0, 0)), glow_mat)
    elif weapon_kind == "warhammer":
        attach_part(arm_obj, bone_name, "Hammer_Haft", bm_cyl(0.032 * s, 0.032 * s, 1.3 * s, 8, (x, y - 0.15 * s, z + 0.15 * s), (0.55, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Hammer_Head", bm_box(0.24 * s, 0.38 * s, 0.24 * s, (x, y - 0.48 * s, z + 0.68 * s), 1.0, (0.55, 0, 0)), glow_mat)
    elif weapon_kind == "scythe":
        attach_part(arm_obj, bone_name, "Scythe_Shaft", bm_cyl(0.028 * s, 0.028 * s, 1.65 * s, 8, (x, y - 0.15 * s, z + 0.15 * s), (0.35, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Scythe_Blade", bm_box(0.04 * s, 0.52 * s, 0.14 * s, (x - 0.12 * s, y - 0.52 * s, z + 0.84 * s), 0.55, (0.2, 0.3, 0.4)), glow_mat)
    elif weapon_kind == "anchor":
        attach_part(arm_obj, bone_name, "Anchor_Shank", bm_cyl(0.045 * s, 0.045 * s, 1.35 * s, 8, (x, y - 0.2 * s, z + 0.1 * s), (0.55, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Anchor_Fluke", bm_box(0.55 * s, 0.12 * s, 0.16 * s, (x, y - 0.5 * s, z + 0.58 * s), 0.8, (0.55, 0, 0)), metal_mat)
    elif weapon_kind == "rifle":
        attach_part(arm_obj, bone_name, "Rifle_Stock", bm_box(0.08 * s, 0.45 * s, 0.14 * s, (x - 0.05 * s, y - 0.15 * s, z + 0.18 * s), 1.0, (0, 0, 0)), primary_mat)
        attach_part(arm_obj, bone_name, "Rifle_Barrel", bm_cyl(0.025 * s, 0.022 * s, 1.15 * s, 8, (x - 0.05 * s, y - 0.72 * s, z + 0.24 * s), (math.pi / 2, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Rifle_Scope", bm_cyl(0.028 * s, 0.028 * s, 0.25 * s, 8, (x - 0.05 * s, y - 0.35 * s, z + 0.32 * s), (math.pi / 2, 0, 0)), glow_mat)
    elif weapon_kind == "time_mace":
        attach_part(arm_obj, bone_name, "Mace_Haft", bm_cyl(0.032 * s, 0.04 * s, 1.25 * s, 8, (x, y - 0.14 * s, z + 0.15 * s), (0.45, 0, 0)), metal_mat)
        attach_part(arm_obj, bone_name, "Mace_Head", bm_sphere(0.16 * s, 0.16 * s, 0.20 * s, 8, 6, (x, y - 0.38 * s, z + 0.68 * s)), glow_mat)
    elif weapon_kind == "twin_daggers":
        attach_part(arm_obj, bone_name, "Dagger_R", bm_box(0.02 * s, 0.06 * s, 0.58 * s, (x, y - 0.25 * s, z + 0.15 * s), 0.25, (1.05, 0, 0)), glow_mat)
        attach_part(arm_obj, "Offhand_L", "Dagger_L", bm_box(0.02 * s, 0.06 * s, 0.58 * s, (-x, y - 0.25 * s, z + 0.15 * s), 0.25, (1.05, 0, 0)), glow_mat)
    elif weapon_kind == "bow":
        attach_part(arm_obj, "Offhand_L", "Bow_Arc", bm_torus(0.45 * s, 0.026 * s, 16, 6, (-x, y - 0.24 * s, z + 0.24 * s), (0, math.pi / 2, 0)), glow_mat)
        attach_part(arm_obj, bone_name, "Frost_Arrow", bm_cyl(0.015 * s, 0.004 * s, 0.75 * s, 6, (x - 0.18 * s, y - 0.26 * s, z + 0.24 * s), (math.pi / 2, 0, 0)), glow_mat)
    elif weapon_kind == "moon_glaive":
        attach_part(arm_obj, bone_name, "Moon_Glaive", bm_torus(0.28 * s, 0.035 * s, 18, 6, (x, y - 0.28 * s, z + 0.25 * s), (0.2, math.pi / 2, 0)), glow_mat)


def add_shield_on_offhand(arm_obj, shield_mat, rim_mat, s: float, x_side: float = -0.46):
    attach_part(arm_obj, "Offhand_L", "Shield_Body", bm_cyl(0.32 * s, 0.30 * s, 0.06 * s, 10, (x_side * s, -0.22 * s, 1.05 * s), (math.pi / 2, 0.25, 0.35)), shield_mat)
    attach_part(arm_obj, "Offhand_L", "Shield_Boss", bm_sphere(0.09 * s, 0.09 * s, 0.09 * s, 8, 6, (x_side * s - 0.03 * s, -0.26 * s, 1.05 * s)), rim_mat)


def build_humanoid_or_ogre(spec: dict):
    uid = spec["id"]
    s = spec.get("scale", 1.0)
    rig_type = spec["rig"]
    arm_obj = build_armature(uid, rig_type, s)

    skin = make_mat(f"{uid}_Skin", spec["skin"], 0.05, 0.65)
    armor = make_mat(f"{uid}_Armor", spec["armor"], spec.get("metallic", 0.55), 0.38)
    cloth = make_mat(f"{uid}_Cloth", spec["cloth"], 0.05, 0.78)
    glow = make_mat(f"{uid}_Glow", spec["glow"], 0.2, 0.2, emit=spec.get("emit", 2.2))
    metal = make_mat(f"{uid}_Metal", spec.get("metal", "#94A3B8"), 0.85, 0.25)

    bulky = spec.get("bulky", 1.0)
    # Legs & Boots
    for side, lx in [("L", -0.15), ("R", 0.15)]:
        bname = f"Leg_{side}"
        attach_part(arm_obj, bname, f"Thigh_{side}", bm_cyl(0.095 * bulky * s, 0.078 * bulky * s, 0.42 * s, 10, (lx * s, 0, 0.58 * s)), cloth)
        attach_part(arm_obj, bname, f"Boot_{side}", bm_cyl(0.082 * bulky * s, 0.092 * bulky * s, 0.34 * s, 10, (lx * s, -0.02 * s, 0.21 * s)), armor)
        attach_part(arm_obj, bname, f"Foot_{side}", bm_box(0.14 * bulky * s, 0.24 * s, 0.09 * s, (lx * s, -0.06 * s, 0.05 * s)), armor)

    # Pelvis & Belt
    attach_part(arm_obj, "Pelvis", "Pelvis_Mesh", bm_box(0.36 * bulky * s, 0.24 * bulky * s, 0.22 * s, (0, 0, 0.86 * s), 1.08), cloth)
    attach_part(arm_obj, "Pelvis", "Belt_Mesh", bm_box(0.39 * bulky * s, 0.26 * bulky * s, 0.07 * s, (0, 0, 0.94 * s)), metal)

    # Chest & Pauldrons
    attach_part(arm_obj, "Chest", "Torso_Mesh", bm_box(0.42 * bulky * s, 0.26 * bulky * s, 0.48 * s, (0, 0, 1.18 * s), 1.24), armor if spec.get("armored_torso", True) else skin)
    attach_part(arm_obj, "Chest", "Pauldron_L", bm_sphere(0.15 * bulky * s, 0.15 * bulky * s, 0.13 * s, 10, 6, (-0.30 * bulky * s, 0, 1.38 * s)), armor)
    attach_part(arm_obj, "Chest", "Pauldron_R", bm_sphere(0.15 * bulky * s, 0.15 * bulky * s, 0.13 * s, 10, 6, (0.30 * bulky * s, 0, 1.38 * s)), armor)

    # Arms & Gauntlets
    for side, ax in [("L", -0.30), ("R", 0.30)]:
        bname = f"Arm_{side}"
        attach_part(arm_obj, bname, f"UpperArm_{side}", bm_cyl(0.08 * bulky * s, 0.068 * bulky * s, 0.28 * s, 8, (ax * bulky * s, -0.02 * s, 1.24 * s), (0.2, 0, 0)), skin)
        attach_part(arm_obj, bname, f"Gauntlet_{side}", bm_cyl(0.072 * bulky * s, 0.062 * bulky * s, 0.26 * s, 8, (ax * 1.25 * s, -0.07 * s, 1.01 * s), (0.35, 0, 0)), armor)

    # Cape / Back Gear
    if spec.get("cape", False):
        attach_part(arm_obj, "Cape", "Cape_Mesh", bm_box(0.46 * s, 0.05 * s, 0.92 * s, (0, 0.22 * s, 0.94 * s), 0.72, (-0.12, 0, 0)), cloth)

    # Heads
    if rig_type == "ogre":
        for hside, hx in [("L", -0.14), ("R", 0.14)]:
            hb = f"Head_{hside}"
            attach_part(arm_obj, hb, f"OgreHead_{hside}", bm_sphere(0.14 * s, 0.14 * s, 0.16 * s, 10, 8, (hx * s, -0.02 * s, 1.58 * s)), skin)
            attach_part(arm_obj, hb, f"OgreHorn_{hside}", bm_cyl(0.035 * s, 0.005 * s, 0.16 * s, 6, (hx * 1.45 * s, 0, 1.72 * s), (0, 0.35 if hside == "R" else -0.35, 0)), metal)
            attach_part(arm_obj, hb, f"OgreEye_{hside}", bm_sphere(0.025 * s, 0.025 * s, 0.025 * s, 6, 4, (hx * s, -0.14 * s, 1.60 * s)), glow)
    else:
        attach_part(arm_obj, "Head", "Head_Mesh", bm_sphere(0.145 * s, 0.155 * s, 0.17 * s, 12, 8, (0, -0.01 * s, 1.58 * s)), skin)
        if uid != "faceless_void":
            attach_part(arm_obj, "Head", "Eye_L", bm_sphere(0.022 * s, 0.022 * s, 0.022 * s, 6, 4, (-0.055 * s, -0.145 * s, 1.59 * s)), glow)
            attach_part(arm_obj, "Head", "Eye_R", bm_sphere(0.022 * s, 0.022 * s, 0.022 * s, 6, 4, (0.055 * s, -0.145 * s, 1.59 * s)), glow)

        headgear = spec.get("headgear", "none")
        if headgear == "hood":
            attach_part(arm_obj, "Head", "Hood_Mesh", bm_box(0.32 * s, 0.34 * s, 0.36 * s, (0, 0.03 * s, 1.60 * s), 0.75), cloth)
        elif headgear == "helm":
            attach_part(arm_obj, "Head", "Helm_Mesh", bm_cyl(0.17 * s, 0.14 * s, 0.24 * s, 10, (0, 0, 1.65 * s)), metal)
            attach_part(arm_obj, "Head", "Helm_Crest", bm_box(0.05 * s, 0.28 * s, 0.16 * s, (0, 0.02 * s, 1.80 * s), 0.7), glow)
        elif headgear == "crown":
            attach_part(arm_obj, "Head", "Crown_Ring", bm_torus(0.14 * s, 0.025 * s, 12, 6, (0, 0, 1.72 * s)), metal)
            for ci, ang in enumerate([-0.7, 0.0, 0.7]):
                attach_part(arm_obj, "Head", f"Crown_Spike_{ci}", bm_cyl(0.025 * s, 0.004 * s, 0.14 * s, 6, (math.sin(ang) * 0.13 * s, -math.cos(ang) * 0.13 * s, 1.79 * s)), glow)
        elif headgear == "mask":
            attach_part(arm_obj, "Head", "Mask_Face", bm_box(0.24 * s, 0.08 * s, 0.28 * s, (0, -0.14 * s, 1.59 * s), 0.9), cloth)
            attach_part(arm_obj, "Head", "Mask_Plume", bm_box(0.26 * s, 0.10 * s, 0.20 * s, (0, -0.02 * s, 1.80 * s), 1.3), glow)
        elif headgear == "flame_hair":
            for fi, fx in enumerate([-0.08, 0.0, 0.08]):
                attach_part(arm_obj, "Head", f"Flame_Lock_{fi}", bm_cyl(0.06 * s, 0.008 * s, 0.28 * s, 6, (fx * s, 0.04 * s, 1.80 * s), (-0.25, fx * 1.4, 0)), glow)
        elif headgear == "hat":
            attach_part(arm_obj, "Head", "Hat_Brim", bm_cyl(0.28 * s, 0.26 * s, 0.04 * s, 12, (0, 0, 1.70 * s)), cloth)
            attach_part(arm_obj, "Head", "Hat_Crown", bm_cyl(0.15 * s, 0.12 * s, 0.18 * s, 10, (0, 0, 1.79 * s)), cloth)
            attach_part(arm_obj, "Head", "Goggles", bm_box(0.20 * s, 0.06 * s, 0.06 * s, (0, -0.15 * s, 1.62 * s)), glow)

    # Special Hero Props
    if uid == "invoker":
        for oi, (ox, oy, oz, col) in enumerate([(-0.42, 0.12, 1.65, "#38BDF8"), (0.0, 0.25, 1.88, "#E879F9"), (0.42, 0.12, 1.65, "#F97316")]):
            orb_mat = make_mat(f"inv_orb_{oi}", col, 0.2, 0.15, emit=3.2)
            attach_part(arm_obj, "Chest", f"Invoker_Orb_{oi}", bm_sphere(0.085 * s, 0.085 * s, 0.085 * s, 10, 8, (ox * s, oy * s, oz * s)), orb_mat)
    elif uid == "tinker":
        attach_part(arm_obj, "Chest", "Tech_Pack", bm_box(0.42 * s, 0.24 * s, 0.44 * s, (0, 0.24 * s, 1.24 * s)), metal)
        attach_part(arm_obj, "Chest", "Laser_Arm_L", bm_cyl(0.045 * s, 0.03 * s, 0.58 * s, 8, (-0.34 * s, 0.06 * s, 1.64 * s), (0.85, 0, 0)), glow)
        attach_part(arm_obj, "Chest", "Rocket_Pod_R", bm_box(0.14 * s, 0.22 * s, 0.16 * s, (0.34 * s, 0.12 * s, 1.64 * s)), glow)
    elif uid == "faceless_void":
        attach_part(arm_obj, "Chest", "Chrono_Halo", bm_torus(0.36 * s, 0.025 * s, 18, 6, (0, 0.14 * s, 1.48 * s), (math.pi / 2, 0, 0)), glow)
    elif uid == "omniknight":
        attach_part(arm_obj, "Chest", "Holy_Halo", bm_torus(0.32 * s, 0.024 * s, 18, 6, (0, 0.16 * s, 1.56 * s), (math.pi / 2, 0, 0)), glow)
    elif uid == "drow_ranger":
        attach_part(arm_obj, "Chest", "Quiver", bm_cyl(0.065 * s, 0.05 * s, 0.48 * s, 8, (0.14 * s, 0.20 * s, 1.22 * s), (0.2, 0.35, 0)), armor)
    elif uid == "enigma":
        attach_part(arm_obj, "Pelvis", "Void_Vortex", bm_torus(0.42 * s, 0.045 * s, 20, 6, (0, 0, 0.35 * s)), glow)
        attach_part(arm_obj, "Chest", "Eidolon_1", bm_sphere(0.09 * s, 0.09 * s, 0.09 * s, 8, 6, (-0.52 * s, -0.1 * s, 1.38 * s)), glow)
        attach_part(arm_obj, "Chest", "Eidolon_2", bm_sphere(0.09 * s, 0.09 * s, 0.09 * s, 8, 6, (0.52 * s, -0.1 * s, 1.38 * s)), glow)
    elif uid == "ancient_golem":
        attach_part(arm_obj, "Chest", "Rune_Core", bm_sphere(0.14 * s, 0.08 * s, 0.16 * s, 8, 6, (0, -0.15 * s, 1.20 * s)), glow)

    if spec.get("weapon"):
        build_weapon_on_bone(arm_obj, "Weapon_R", spec["weapon"], cloth, metal, glow, s, 0.38 * bulky)
    if spec.get("shield"):
        add_shield_on_offhand(arm_obj, armor, glow, s, -0.38 * bulky)

    return arm_obj


def build_quad_centaur_or_mount(spec: dict):
    uid = spec["id"]
    s = spec.get("scale", 1.05)
    arm_obj = build_armature(uid, "quad_centaur", s)

    skin = make_mat(f"{uid}_Skin", spec["skin"], 0.08, 0.6)
    armor = make_mat(f"{uid}_Armor", spec["armor"], 0.65, 0.35)
    cloth = make_mat(f"{uid}_Cloth", spec["cloth"], 0.1, 0.72)
    glow = make_mat(f"{uid}_Glow", spec["glow"], 0.2, 0.2, emit=2.2)
    metal = make_mat(f"{uid}_Metal", spec.get("metal", "#94A3B8"), 0.85, 0.25)

    # Quadruped Beast Body + 4 Legs + Tail
    attach_part(arm_obj, "Body_Quad", "Beast_Body", bm_box(0.46 * s, 0.82 * s, 0.36 * s, (0, 0.06 * s, 0.76 * s), 0.92), skin if uid != "luna" else cloth)
    attach_part(arm_obj, "Body_Quad", "Saddle_Armor", bm_box(0.49 * s, 0.54 * s, 0.20 * s, (0, 0.02 * s, 0.85 * s)), armor)
    for ln, lx, ly in [("Leg_FL", -0.20, -0.25), ("Leg_FR", 0.20, -0.25), ("Leg_BL", -0.20, 0.32), ("Leg_BR", 0.20, 0.32)]:
        attach_part(arm_obj, ln, f"{ln}_Mesh", bm_cyl(0.085 * s, 0.065 * s, 0.68 * s, 8, (lx * s, ly * s, 0.36 * s)), skin if uid != "luna" else cloth)
        attach_part(arm_obj, ln, f"{ln}_Hoof", bm_cyl(0.075 * s, 0.085 * s, 0.10 * s, 8, (lx * s, ly * s, 0.05 * s)), armor)
    attach_part(arm_obj, "Tail", "Tail_Mesh", bm_cyl(0.05 * s, 0.015 * s, 0.55 * s, 6, (0, 0.62 * s, 0.68 * s), (0.9, 0, 0)), cloth)

    # If Luna, add Panther beast head on Body_Quad
    if uid == "luna":
        attach_part(arm_obj, "Body_Quad", "Panther_Head", bm_sphere(0.15 * s, 0.20 * s, 0.14 * s, 10, 8, (0, -0.45 * s, 0.88 * s)), cloth)
        attach_part(arm_obj, "Body_Quad", "Panther_Eyes", bm_box(0.14 * s, 0.04 * s, 0.03 * s, (0, -0.62 * s, 0.90 * s)), glow)

    # Upper Torso + Head + Arms
    attach_part(arm_obj, "Chest", "Upper_Torso", bm_box(0.42 * s, 0.24 * s, 0.46 * s, (0, -0.26 * s, 1.16 * s), 1.22), armor)
    attach_part(arm_obj, "Head", "Upper_Head", bm_sphere(0.14 * s, 0.15 * s, 0.16 * s, 10, 8, (0, -0.26 * s, 1.54 * s)), skin)
    attach_part(arm_obj, "Head", "Upper_Eyes", bm_box(0.14 * s, 0.04 * s, 0.035 * s, (0, -0.40 * s, 1.55 * s)), glow)
    if uid in ("centaur_warrunner", "magnus"):
        attach_part(arm_obj, "Head", "Horn_L", bm_cyl(0.045 * s, 0.008 * s, 0.34 * s, 6, (-0.18 * s, -0.30 * s, 1.65 * s), (0.3, -0.6, 0)), metal)
        attach_part(arm_obj, "Head", "Horn_R", bm_cyl(0.045 * s, 0.008 * s, 0.34 * s, 6, (0.18 * s, -0.30 * s, 1.65 * s), (0.3, 0.6, 0)), metal)
    for side, ax in [("L", -0.29), ("R", 0.29)]:
        attach_part(arm_obj, f"Arm_{side}", f"UpperArm_{side}", bm_cyl(0.08 * s, 0.065 * s, 0.42 * s, 8, (ax * s, -0.28 * s, 1.12 * s), (0.25, 0, 0)), skin)

    if spec.get("weapon"):
        build_weapon_on_bone(arm_obj, "Weapon_R", spec["weapon"], cloth, metal, glow, s, 0.36)
    if spec.get("shield"):
        add_shield_on_offhand(arm_obj, armor, glow, s, -0.38)
    return arm_obj


def build_wolf(spec: dict):
    uid = spec["id"]
    s = spec.get("scale", 0.95)
    arm_obj = build_armature(uid, "wolf", s)
    fur = make_mat(f"{uid}_Fur", spec["skin"], 0.05, 0.72)
    ruff = make_mat(f"{uid}_Ruff", spec["armor"], 0.1, 0.6)
    glow = make_mat(f"{uid}_Glow", spec["glow"], 0.2, 0.2, emit=2.4)
    fang = make_mat(f"{uid}_Fang", "#F8FAFC", 0.1, 0.2)

    attach_part(arm_obj, "Body_Quad", "Wolf_Torso", bm_box(0.38 * s, 0.88 * s, 0.34 * s, (0, 0.04 * s, 0.72 * s), 0.9), fur)
    attach_part(arm_obj, "Body_Quad", "Wolf_Ruff", bm_sphere(0.28 * s, 0.26 * s, 0.28 * s, 10, 8, (0, -0.28 * s, 0.78 * s)), ruff)
    for ln, lx, ly in [("Leg_FL", -0.18, -0.25), ("Leg_FR", 0.18, -0.25), ("Leg_BL", -0.18, 0.32), ("Leg_BR", 0.18, 0.32)]:
        attach_part(arm_obj, ln, f"{ln}_Mesh", bm_cyl(0.07 * s, 0.045 * s, 0.62 * s, 8, (lx * s, ly * s, 0.34 * s)), fur)
    attach_part(arm_obj, "Tail", "Wolf_Tail", bm_cyl(0.08 * s, 0.02 * s, 0.55 * s, 8, (0, 0.65 * s, 0.66 * s), (0.8, 0, 0)), ruff)
    attach_part(arm_obj, "Head", "Wolf_Skull", bm_box(0.26 * s, 0.34 * s, 0.24 * s, (0, -0.52 * s, 0.85 * s), 0.82), fur)
    attach_part(arm_obj, "Head", "Wolf_Snout", bm_box(0.15 * s, 0.24 * s, 0.14 * s, (0, -0.74 * s, 0.81 * s), 0.75), ruff)
    attach_part(arm_obj, "Head", "Ear_L", bm_cyl(0.05 * s, 0.008 * s, 0.16 * s, 6, (-0.10 * s, -0.46 * s, 1.02 * s)), fur)
    attach_part(arm_obj, "Head", "Ear_R", bm_cyl(0.05 * s, 0.008 * s, 0.16 * s, 6, (0.10 * s, -0.46 * s, 1.02 * s)), fur)
    attach_part(arm_obj, "Head", "Fang_L", bm_cyl(0.018 * s, 0.003 * s, 0.08 * s, 6, (-0.05 * s, -0.82 * s, 0.73 * s), (math.pi, 0, 0)), fang)
    attach_part(arm_obj, "Head", "Fang_R", bm_cyl(0.018 * s, 0.003 * s, 0.08 * s, 6, (0.05 * s, -0.82 * s, 0.73 * s), (math.pi, 0, 0)), fang)
    attach_part(arm_obj, "Head", "Wolf_Eyes", bm_box(0.16 * s, 0.04 * s, 0.04 * s, (0, -0.68 * s, 0.90 * s)), glow)
    return arm_obj


def build_dragon_jakiro(spec: dict):
    uid = spec["id"]
    s = 1.05
    arm_obj = build_armature(uid, "dragon", s)
    scales = make_mat(f"{uid}_Scales", "#1E293B", 0.35, 0.45)
    ice_mat = make_mat(f"{uid}_Ice", "#0EA5E9", 0.2, 0.2, emit=2.4)
    fire_mat = make_mat(f"{uid}_Fire", "#EA580C", 0.2, 0.2, emit=2.4)

    attach_part(arm_obj, "Body_Quad", "Drake_Body", bm_box(0.46 * s, 0.85 * s, 0.38 * s, (0, 0.04 * s, 0.78 * s), 0.9), scales)
    for ln, lx, ly in [("Leg_FL", -0.22, -0.25), ("Leg_FR", 0.22, -0.25), ("Leg_BL", -0.22, 0.32), ("Leg_BR", 0.22, 0.32)]:
        attach_part(arm_obj, ln, f"{ln}_Mesh", bm_cyl(0.085 * s, 0.06 * s, 0.65 * s, 8, (lx * s, ly * s, 0.36 * s)), scales)
    attach_part(arm_obj, "Tail", "Drake_Tail", bm_cyl(0.10 * s, 0.02 * s, 0.75 * s, 8, (0, 0.68 * s, 0.68 * s), (1.05, 0, 0)), scales)

    attach_part(arm_obj, "Chest", "Drake_Chest", bm_box(0.42 * s, 0.34 * s, 0.36 * s, (0, -0.36 * s, 1.02 * s)), scales)
    attach_part(arm_obj, "Head_L", "Ice_Head", bm_box(0.22 * s, 0.36 * s, 0.22 * s, (-0.22 * s, -0.68 * s, 1.38 * s), 0.75), ice_mat)
    attach_part(arm_obj, "Head_R", "Fire_Head", bm_box(0.22 * s, 0.36 * s, 0.22 * s, (0.22 * s, -0.68 * s, 1.38 * s), 0.75), fire_mat)
    attach_part(arm_obj, "Wing_L", "Wing_Ice", bm_box(0.82 * s, 0.44 * s, 0.04 * s, (-0.64 * s, 0.10 * s, 1.28 * s), 0.65, (0.2, -0.35, 0)), ice_mat)
    attach_part(arm_obj, "Wing_R", "Wing_Fire", bm_box(0.82 * s, 0.44 * s, 0.04 * s, (0.64 * s, 0.10 * s, 1.28 * s), 0.65, (0.2, 0.35, 0)), fire_mat)
    return arm_obj


def build_siege_cart(spec: dict):
    uid = spec["id"]
    s = 1.0
    arm_obj = build_armature(uid, "siege_cart", s)
    wood = make_mat(f"{uid}_Wood", "#78350F", 0.05, 0.75)
    iron = make_mat(f"{uid}_Iron", "#64748B", 0.85, 0.3)
    fire = make_mat(f"{uid}_Flame", "#F59E0B", 0.2, 0.2, emit=2.8)

    attach_part(arm_obj, "Chassis", "Cart_Deck", bm_box(0.76 * s, 0.96 * s, 0.28 * s, (0, 0, 0.46 * s)), wood)
    attach_part(arm_obj, "Chassis", "Cart_Uprights", bm_box(0.68 * s, 0.16 * s, 0.56 * s, (0, -0.22 * s, 0.76 * s)), iron)
    for wn, wx, wy in [("Wheel_FL", -0.46, -0.35), ("Wheel_FR", 0.46, -0.35), ("Wheel_BL", -0.46, 0.35), ("Wheel_BR", 0.46, 0.35)]:
        attach_part(arm_obj, wn, f"{wn}_Rim", bm_cyl(0.28 * s, 0.28 * s, 0.10 * s, 12, (wx * s, wy * s, 0.28 * s), (0, math.pi / 2, 0)), iron)
        attach_part(arm_obj, wn, f"{wn}_Hub", bm_cyl(0.14 * s, 0.14 * s, 0.12 * s, 8, (wx * s, wy * s, 0.28 * s), (0, math.pi / 2, 0)), wood)
    attach_part(arm_obj, "Arm_Catapult", "Catapult_Beam", bm_box(0.14 * s, 0.88 * s, 0.10 * s, (0, 0.18 * s, 0.95 * s), 1.0, (0.55, 0, 0)), wood)
    attach_part(arm_obj, "Arm_Catapult", "Boulder_Payload", bm_sphere(0.22 * s, 0.22 * s, 0.22 * s, 10, 8, (0, 0.52 * s, 1.18 * s)), fire)
    return arm_obj


def add_nla_animations(arm_obj, rig_type: str):
    if not arm_obj.animation_data:
        arm_obj.animation_data_create()
    pbones = arm_obj.pose.bones
    for pb in pbones:
        pb.rotation_mode = "XYZ"

    def make_clip(clip_name: str, keyframes: dict[int, dict[str, tuple[tuple[float, float, float], tuple[float, float, float] | None]]]):
        action = bpy.data.actions.new(name=clip_name)
        arm_obj.animation_data.action = action
        for frame, bones_pose in keyframes.items():
            for bname, (rot, loc) in bones_pose.items():
                if bname not in pbones:
                    continue
                pb = pbones[bname]
                pb.rotation_euler = rot
                pb.keyframe_insert(data_path="rotation_euler", frame=frame)
                if loc is not None:
                    pb.location = loc
                    pb.keyframe_insert(data_path="location", frame=frame)
        # Reset pose before pushing to NLA
        for pb in pbones:
            pb.rotation_euler = (0.0, 0.0, 0.0)
            pb.location = (0.0, 0.0, 0.0)
        track = arm_obj.animation_data.nla_tracks.new()
        track.name = clip_name
        strip = track.strips.new(clip_name, 1, action)
        strip.action_frame_start = min(keyframes.keys())
        strip.action_frame_end = max(keyframes.keys())
        arm_obj.animation_data.action = None

    if rig_type == "siege_cart":
        make_clip("Idle", {
            1: {"Chassis": ((0, 0, 0), (0, 0, 0)), "Arm_Catapult": ((0, 0, 0), None)},
            15: {"Chassis": ((0.02, 0, 0), (0, 0, 0.02)), "Arm_Catapult": ((0.08, 0, 0), None)},
            30: {"Chassis": ((0, 0, 0), (0, 0, 0)), "Arm_Catapult": ((0, 0, 0), None)},
        })
        make_clip("Attack", {
            1: {"Arm_Catapult": ((0.2, 0, 0), None), "Chassis": ((-0.05, 0, 0), None)},
            8: {"Arm_Catapult": ((-0.85, 0, 0), None), "Chassis": ((0.08, 0, 0), (0, -0.06, 0))},
            20: {"Arm_Catapult": ((0, 0, 0), None), "Chassis": ((0, 0, 0), (0, 0, 0))},
        })
        make_clip("Hit", {
            1: {"Chassis": ((0, 0, 0), (0, 0, 0))},
            6: {"Chassis": ((-0.15, 0, 0.08), (0, 0.08, 0))},
            14: {"Chassis": ((0, 0, 0), (0, 0, 0))},
        })
        make_clip("Victory", {
            1: {"Chassis": ((0, 0, 0), (0, 0, 0))},
            14: {"Chassis": ((0, 0, 0), (0, 0, 0.14)), "Arm_Catapult": ((-0.3, 0, 0), None)},
            28: {"Chassis": ((0, 0, 0), (0, 0, 0)), "Arm_Catapult": ((0, 0, 0), None)},
        })
    elif rig_type in ("quad_centaur", "wolf", "dragon"):
        make_clip("Idle", {
            1: {"Body_Quad": ((0, 0, 0), (0, 0, 0)), "Chest": ((0, 0, 0), None), "Wing_L": ((0, 0, 0), None), "Wing_R": ((0, 0, 0), None)},
            15: {"Body_Quad": ((0.03, 0, 0), (0, 0, 0.03)), "Chest": ((0.05, 0, 0), None), "Wing_L": ((0, -0.18, 0), None), "Wing_R": ((0, 0.18, 0), None)},
            30: {"Body_Quad": ((0, 0, 0), (0, 0, 0)), "Chest": ((0, 0, 0), None), "Wing_L": ((0, 0, 0), None), "Wing_R": ((0, 0, 0), None)},
        })
        make_clip("Attack", {
            1: {"Body_Quad": ((-0.12, 0, 0), (0, 0.05, 0)), "Arm_R": ((-0.6, 0, 0), None)},
            9: {"Body_Quad": ((0.20, 0, 0), (0, -0.15, 0.06)), "Arm_R": ((0.95, 0, 0), None), "Head": ((0.22, 0, 0), None), "Head_L": ((0.2, 0, 0), None), "Head_R": ((0.2, 0, 0), None)},
            20: {"Body_Quad": ((0, 0, 0), (0, 0, 0)), "Arm_R": ((0, 0, 0), None), "Head": ((0, 0, 0), None)},
        })
        make_clip("Hit", {
            1: {"Body_Quad": ((0, 0, 0), (0, 0, 0))},
            6: {"Body_Quad": ((-0.18, 0, 0), (0, 0.12, 0))},
            14: {"Body_Quad": ((0, 0, 0), (0, 0, 0))},
        })
        make_clip("Victory", {
            1: {"Body_Quad": ((0, 0, 0), (0, 0, 0)), "Arm_R": ((0, 0, 0), None)},
            14: {"Body_Quad": ((-0.18, 0, 0), (0, 0, 0.16)), "Arm_R": ((-1.15, 0, 0), None), "Wing_L": ((0, -0.35, 0), None), "Wing_R": ((0, 0.35, 0), None)},
            28: {"Body_Quad": ((0, 0, 0), (0, 0, 0)), "Arm_R": ((0, 0, 0), None)},
        })
    else:  # humanoid & ogre
        make_clip("Idle", {
            1: {"Pelvis": ((0, 0, 0), (0, 0, 0)), "Chest": ((0, 0, 0), None), "Arm_R": ((0.06, 0, 0), None), "Arm_L": ((0.04, 0, 0), None)},
            15: {"Pelvis": ((0, 0, 0), (0, 0, 0.03)), "Chest": ((0.06, 0, 0), None), "Arm_R": ((-0.05, 0, 0), None), "Arm_L": ((0.10, 0, 0), None)},
            30: {"Pelvis": ((0, 0, 0), (0, 0, 0)), "Chest": ((0, 0, 0), None), "Arm_R": ((0.06, 0, 0), None), "Arm_L": ((0.04, 0, 0), None)},
        })
        make_clip("Attack", {
            1: {"Chest": ((0, 0, -0.28), None), "Arm_R": ((-0.85, 0, -0.2), None), "Pelvis": ((0, 0, 0), (0, 0.05, 0))},
            9: {"Chest": ((0.22, 0, 0.32), None), "Arm_R": ((1.10, 0, 0.2), None), "Pelvis": ((0, 0, 0), (0, -0.16, 0.04))},
            20: {"Chest": ((0, 0, 0), None), "Arm_R": ((0, 0, 0), None), "Pelvis": ((0, 0, 0), (0, 0, 0))},
        })
        make_clip("Hit", {
            1: {"Chest": ((0, 0, 0), None), "Pelvis": ((0, 0, 0), (0, 0, 0))},
            6: {"Chest": ((-0.32, 0, 0.12), None), "Pelvis": ((0, 0, 0), (0, 0.12, 0))},
            14: {"Chest": ((0, 0, 0), None), "Pelvis": ((0, 0, 0), (0, 0, 0))},
        })
        make_clip("Victory", {
            1: {"Pelvis": ((0, 0, 0), (0, 0, 0)), "Arm_R": ((0, 0, 0), None), "Arm_L": ((0, 0, 0), None)},
            14: {"Pelvis": ((0, 0, 0), (0, 0, 0.18)), "Arm_R": ((-1.35, 0, -0.2), None), "Arm_L": ((-0.85, 0, 0.2), None)},
            28: {"Pelvis": ((0, 0, 0), (0, 0, 0)), "Arm_R": ((0, 0, 0), None), "Arm_L": ((0, 0, 0), None)},
        })


HERO_SPECS = [
    # R (6)
    {"id": "melee_creep", "rig": "humanoid", "scale": 0.92, "bulky": 0.96, "skin": "#A7F3D0", "armor": "#047857", "cloth": "#1E293B", "glow": "#34D399", "headgear": "helm", "weapon": "shortsword", "shield": True},
    {"id": "ranged_creep", "rig": "humanoid", "scale": 0.90, "bulky": 0.85, "skin": "#BAE6FD", "armor": "#0F766E", "cloth": "#0E7490", "glow": "#38BDF8", "headgear": "hood", "weapon": "staff", "cape": True, "armored_torso": False},
    {"id": "siege_cart", "rig": "siege_cart", "scale": 1.0},
    {"id": "alpha_wolf", "rig": "wolf", "scale": 0.95, "skin": "#64748B", "armor": "#CBD5E1", "glow": "#F87171"},
    {"id": "centaur_brute", "rig": "quad_centaur", "scale": 1.08, "skin": "#78350F", "armor": "#065F46", "cloth": "#334155", "glow": "#34D399", "weapon": "ogre_club"},
    {"id": "ancient_golem", "rig": "humanoid", "scale": 1.18, "bulky": 1.38, "skin": "#475569", "armor": "#334155", "cloth": "#1E293B", "glow": "#10B981", "metallic": 0.1, "headgear": "none"},
    # SR (10)
    {"id": "ogre_magi", "rig": "ogre", "scale": 1.12, "bulky": 1.32, "skin": "#4F46E5", "armor": "#9A3412", "cloth": "#4338CA", "glow": "#FB923C", "weapon": "ogre_club", "armored_torso": False},
    {"id": "crystal_maiden", "rig": "humanoid", "scale": 0.96, "bulky": 0.84, "skin": "#FDE68A", "armor": "#38BDF8", "cloth": "#1E3A8A", "glow": "#BAE6FD", "headgear": "hood", "weapon": "frost_staff", "cape": True},
    {"id": "axe", "rig": "humanoid", "scale": 1.10, "bulky": 1.24, "skin": "#DC2626", "armor": "#334155", "cloth": "#7F1D1D", "glow": "#FCA5A5", "headgear": "none", "weapon": "great_axe", "armored_torso": False},
    {"id": "centaur_warrunner", "rig": "quad_centaur", "scale": 1.12, "skin": "#991B1B", "armor": "#4F46E5", "cloth": "#1E293B", "glow": "#818CF8", "weapon": "great_axe"},
    {"id": "witch_doctor", "rig": "humanoid", "scale": 0.96, "bulky": 0.90, "skin": "#7C3AED", "armor": "#047857", "cloth": "#312E81", "glow": "#A7F3D0", "headgear": "mask", "weapon": "voodoo_staff", "cape": True, "armored_torso": False},
    {"id": "dazzle", "rig": "humanoid", "scale": 0.98, "bulky": 0.90, "skin": "#EC4899", "armor": "#4338CA", "cloth": "#831843", "glow": "#F472B6", "headgear": "mask", "weapon": "ritual_staff", "cape": True},
    {"id": "lina", "rig": "humanoid", "scale": 0.97, "bulky": 0.84, "skin": "#FDE68A", "armor": "#EA580C", "cloth": "#991B1B", "glow": "#FDBA74", "headgear": "flame_hair", "weapon": "staff", "cape": True},
    {"id": "jakiro", "rig": "dragon", "scale": 1.05},
    {"id": "abaddon", "rig": "humanoid", "scale": 1.04, "bulky": 1.08, "skin": "#0F766E", "armor": "#1E293B", "cloth": "#312E81", "glow": "#5EEAD4", "headgear": "helm", "weapon": "runeblade", "cape": True},
    {"id": "mars", "rig": "humanoid", "scale": 1.08, "bulky": 1.14, "skin": "#B91C1C", "armor": "#B45309", "cloth": "#7F1D1D", "glow": "#FBBF24", "headgear": "helm", "weapon": "spear", "shield": True, "cape": True},
    # SSR (8)
    {"id": "juggernaut", "rig": "humanoid", "scale": 1.02, "bulky": 1.00, "skin": "#D97706", "armor": "#991B1B", "cloth": "#1E293B", "glow": "#FDE68A", "headgear": "mask", "weapon": "katana", "cape": True},
    {"id": "omniknight", "rig": "humanoid", "scale": 1.06, "bulky": 1.12, "skin": "#FDE68A", "armor": "#E2E8F0", "cloth": "#1E3A8A", "glow": "#FBBF24", "headgear": "helm", "weapon": "warhammer", "cape": True},
    {"id": "necrophos", "rig": "humanoid", "scale": 1.00, "bulky": 0.96, "skin": "#065F46", "armor": "#D97706", "cloth": "#064E3B", "glow": "#34D399", "headgear": "hood", "weapon": "scythe", "cape": True},
    {"id": "magnus", "rig": "quad_centaur", "scale": 1.16, "skin": "#334155", "armor": "#D97706", "cloth": "#1E293B", "glow": "#FCD34D", "weapon": "polearm"},
    {"id": "tidehunter", "rig": "humanoid", "scale": 1.16, "bulky": 1.35, "skin": "#0F766E", "armor": "#B45309", "cloth": "#064E3B", "glow": "#5EEAD4", "headgear": "none", "weapon": "anchor", "armored_torso": False},
    {"id": "luna", "rig": "quad_centaur", "scale": 1.04, "skin": "#FDE68A", "armor": "#F59E0B", "cloth": "#1E3A8A", "glow": "#93C5FD", "weapon": "moon_glaive", "shield": True},
    {"id": "sniper", "rig": "humanoid", "scale": 0.86, "bulky": 1.08, "skin": "#FDE68A", "armor": "#D97706", "cloth": "#334155", "glow": "#FDE047", "headgear": "hat", "weapon": "rifle", "cape": True},
    {"id": "enigma", "rig": "humanoid", "scale": 1.08, "bulky": 0.96, "skin": "#1E1B4B", "armor": "#6D28D9", "cloth": "#0F172A", "glow": "#DDD6FE", "headgear": "none", "armored_torso": False},
    # UR (6)
    {"id": "faceless_void", "rig": "humanoid", "scale": 1.06, "bulky": 1.06, "skin": "#6D28D9", "armor": "#E11D48", "cloth": "#1E1B4B", "glow": "#FDA4AF", "headgear": "none", "weapon": "time_mace", "armored_torso": False},
    {"id": "drow_ranger", "rig": "humanoid", "scale": 0.98, "bulky": 0.86, "skin": "#93C5FD", "armor": "#1E3A8A", "cloth": "#0F172A", "glow": "#38BDF8", "headgear": "hood", "weapon": "bow", "cape": True},
    {"id": "phantom_assassin", "rig": "humanoid", "scale": 0.98, "bulky": 0.88, "skin": "#0F766E", "armor": "#134E4A", "cloth": "#090D16", "glow": "#F43F5E", "headgear": "hood", "weapon": "twin_daggers", "cape": True},
    {"id": "tinker", "rig": "humanoid", "scale": 0.88, "bulky": 1.12, "skin": "#FDE68A", "armor": "#CA8A04", "cloth": "#9F1239", "glow": "#FDE047", "headgear": "hat"},
    {"id": "invoker", "rig": "humanoid", "scale": 1.02, "bulky": 0.94, "skin": "#FEF3C7", "armor": "#9F1239", "cloth": "#4C1D95", "glow": "#FBBF24", "headgear": "crown", "cape": True},
    {"id": "wraith_king", "rig": "humanoid", "scale": 1.12, "bulky": 1.22, "skin": "#065F46", "armor": "#1E293B", "cloth": "#881337", "glow": "#34D399", "headgear": "crown", "weapon": "greatsword", "cape": True},
]


def generate_one(spec: dict):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rig_type = spec["rig"]

    if rig_type == "siege_cart":
        arm_obj = build_siege_cart(spec)
    elif rig_type == "wolf":
        arm_obj = build_wolf(spec)
    elif rig_type == "dragon":
        arm_obj = build_dragon_jakiro(spec)
    elif rig_type == "quad_centaur":
        arm_obj = build_quad_centaur_or_mount(spec)
    else:
        arm_obj = build_humanoid_or_ogre(spec)

    add_nla_animations(arm_obj, rig_type)

    out_path = os.path.join(OUT_DIR, f"{spec['id']}.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_animations=True,
        export_nla_strips=True,
    )
    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"[GLB OK] {spec['id']}.glb ({size_kb:.1f} KB)")


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    only_filter = None
    if "--" in sys.argv:
        extra = sys.argv[sys.argv.index("--") + 1 :]
        if "--only" in extra:
            idx = extra.index("--only")
            if idx + 1 < len(extra):
                only_filter = set(extra[idx + 1].split(","))

    selected = [s for s in HERO_SPECS if only_filter is None or s["id"] in only_filter]
    print(f"Generating {len(selected)} Dota-inspired rigged .glb models into {OUT_DIR}")
    for spec in selected:
        generate_one(spec)
    print("All requested .glb models generated successfully.")


if __name__ == "__main__":
    main()
