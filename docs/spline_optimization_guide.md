# Spline Asset Optimization Guide

To ensure smooth performance for the NEXBOT animation, follow these steps in the Spline Editor before exporting.

## 1. Geometry Optimization
The NEXBOT model is complex. Reducing the polygon count is the most effective way to improve frame rates.

- **Select the Robot Mesh**: Look for subdivision levels in the right sidebar. Lower them if possible (aim for a total scene count under 150k polygons).
- **Smooth Modifiers**: If you used "Smooth" on objects, try to reduce the iterations.
- **Delete Hidden Data**: Remove any objects that are hidden or inside the robot's body that aren't visible.

## 2. Export Settings (Crucial)
When you click **Export** → **Code**, check these settings:

- **Geometry Quality**: Set to **Performance** (not Quality).
- **Draco Compression**: **ENABLE THIS.** It reduces the `.splinecode` file size by up to 80%.
- **Compress Images**: If the robot uses textures, ensure image compression is enabled.

## 3. Lighting & Materials
- **Max 3 Lights**: Each light adds an extra render pass. Try to use only 2 lights and an environment map.
- **Matcaps**: If the robot doesn't need to react to moving lights, use **Matcap materials** instead of "Standard/Physical". They are significantly faster to render.

## 4. Hosting
- **Self-Host**: Instead of using the `prod.spline.design` URL, download the `.splinecode` file and place it in your `public/` folder. This eliminates one DNS lookup and gives you control over caching.
