/** Exact Blender Python source for the mold-box generator. Do not alter geometry logic. */
export const blenderMoldBoxScript = `import bpy

# Clear existing scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# Mold box parameters (millimeters)
wall_thickness = 0.8
outer_x = 60
outer_y = 60
outer_z = 10

# Create outer box
bpy.ops.mesh.primitive_cube_add(size=1)
outer = bpy.context.active_object
outer.name = "Box"
outer.dimensions = (outer_x, outer_y, outer_z)
outer.location = (outer_x / 2, outer_y / 2, outer_z / 2)

# Create inner cutting volume
bpy.ops.mesh.primitive_cube_add(size=1)
inner = bpy.context.active_object
inner.dimensions = (
    outer_x - 2 * wall_thickness,
    outer_y - 2 * wall_thickness,
    outer_z - wall_thickness + 0.1
)

inner.location = (
    outer_x / 2,
    outer_y / 2,
    (outer_z - wall_thickness) / 2
)

# Hollow the outer box using a Boolean Difference
mod = outer.modifiers.new(name="Hollow", type='BOOLEAN')
mod.operation = 'DIFFERENCE'
mod.object = inner

bpy.context.view_layer.objects.active = outer
bpy.ops.object.modifier_apply(modifier="Hollow")

# Remove the temporary cutting object
bpy.data.objects.remove(inner, do_unlink=True)

bpy.context.view_layer.update()

# Calculate and report actual geometry dimensions
top_wall = wall_thickness - 0.05

print(
    f"Box created: {outer_x} x {outer_y} x {outer_z} mm | "
    f"Side walls: {wall_thickness} mm | "
    f"Top wall: approximately {top_wall:.2f} mm | "
    f"Open bottom"
)
`;
