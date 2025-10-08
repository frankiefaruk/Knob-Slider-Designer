# Knob Design & Export Tool

A simple, browser-based tool to design custom UI knobs and export them as a PNG sequence. This is particularly useful for creating assets for software like audio plugins (e.g., for Decent Sampler, VSTs) or other applications requiring animated knobs.

## Features

This tool provides a live preview and a wide range of customization options:

### Knob Appearance
-   **Fill Style**: Flat color, two-color gradient, or transparent.
-   **Fill Colors**: Customizable colors for flat or gradient fills.
-   **Stroke**: Adjustable stroke color and width.
-   **Drop Shadow**: Toggleable drop shadow with customizable color, blur, and offset.

### Indicator
-   **Shape**: Choose between Line, Circle, Triangle, or Arrow.
-   **Style**: Customizable color and size.

### Value Display
-   **Font**: Select from a list of Google Fonts (Roboto, Open Sans, etc.) or system fonts (Arial).
-   **Style**: Adjustable font color, size, and weight (regular/bold).

### Button Design (New!)
-   **Shape Options**: Circle or Rectangle with configurable corner radius
-   **Size Control**: Adjustable button size from 20px to 100px
-   **Stroke Width**: Customizable border thickness
-   **Text Label**: Editable button text with font size control
-   **Two States**: On (filled) and Off (stroked) states with automatic color coordination
-   **Multiple Buttons**: Create and manage multiple button designs
-   **Live Preview**: Real-time preview of button states in the center panel

### Exporting
-   **PNG Sequence**: Export the knob animation (from value 0 to 127) as a sequence of PNG images, conveniently packaged in a `.zip` file.
-   **Button Spritesheets**: Export each button as a 2-frame vertical spritesheet (Off → On states)
-   **Animation Preview**: Animate the knob through its full range before exporting.

### Other
-   **Background Color**: Change the background color of the preview area to see how the knob looks in different contexts.
-   **Reset**: Buttons to reset the knob's value to 0 or reset all design settings to their defaults.
-   **Global Color Reset**: Use the "Reset Color" picker to update all colors simultaneously

## How to Use

### Knob and Slider Design
1.  **Open the tool**: Simply open the `index.html` file in a modern web browser.
2.  **Design your knob**: Use the control panel on the left to customize the appearance of your knob. All changes are reflected in the live preview.
3.  **Preview animation**: Click the "Animate" (▶) button in the footer to see a preview of the knob rotating through its full range.
4.  **Export**: When you are satisfied with your design, click the "Export PNG Sequence" (↓) button. This will generate 128 frames of the knob animation and download them as a `SpriteSheets-YYYY-MM-DD_HH-MM-SS.zip` file.
5.  **Reset**: Use the "Reset to 0" button to set the knob back to its initial position, or the "Reset to Default Settings" button to revert all design choices.

### Button Design (New Feature)
1.  **Access Button Panel**: Use the "Button Design" panel on the right side of the interface.
2.  **Configure Button Settings**:
    - Select button shape (Circle or Rectangle)
    - Adjust button size using the size slider
    - Set stroke width for the outline
    - Enter button text label
    - Adjust font size for the text
    - For rectangles, set corner radius for rounded corners
3.  **Add Button**: Click "Add Button" to create a button with the current settings. The button will appear in the preview area.
4.  **Manage Multiple Buttons**: You can create multiple buttons with different settings. Each button will be exported separately.
5.  **Delete Buttons**: Use the "Delete" button below each button preview to remove individual buttons, or "Clear All Buttons" to remove all buttons.
6.  **Export**: When you export, each button will be included as a separate 2-frame spritesheet (Off → On states) in the ZIP file.

### Color Management
- **Global Color Reset**: Use the "Reset Color" picker in the Knob Design panel to update all colors (knob, slider, and buttons) simultaneously
- **Button Colors**: Buttons automatically use the current font color for the filled state and stroke color for the outline state

## Dependencies

This tool runs entirely in the browser and leverages the following client-side libraries:

-   JSZip - for creating the `.zip` file.
-   FileSaver.js - for saving the generated file.

These are included via a CDN, so no installation is required to run the tool.

## Technical Implementation

The application is built with vanilla HTML, CSS, and JavaScript, with no build process required.

### Core Logic (`script.js`)

-   **State Management**: All design options are stored in JavaScript variables. On change, the corresponding `updateKnobStyle()` or `drawIndicator()` function is called to re-render the preview. Settings are persisted in `localStorage` to save your design between sessions.
-   **Rendering**: The knob preview is rendered using standard HTML elements and CSS. The `transform: rotate()` property is used to update the knob's position.
-   **Export Process**: The export functionality (`exportSpriteSheets` function) works as follows:
    1.  It creates two temporary `<canvas>` elements in memory: one for the knob spritesheet and one for the vertical slider spritesheet.
    2.  It iterates from 0 to 127 (the number of frames). In each iteration:
        -   It draws the knob/slider at the corresponding state onto a small, temporary canvas. This is done using the Canvas API to replicate the CSS styling.
        -   It then draws the content of that small canvas onto the larger spritesheet canvas at the correct vertical position.
    3.  Once the loops are complete, the two spritesheet canvases are converted to PNG blobs.
    4.  `JSZip` is used to package these two PNGs and two metadata `.txt` files into a single `.zip` archive.
    5.  `FileSaver.js` triggers the download of the zip file.

### Alternative Export Formats (e.g., Animated PNG)

The application currently exports PNG spritesheets, which is the standard for many audio plugin frameworks. An alternative would be to generate an **Animated PNG (APNG)**, which is a single file that plays as an animation.

To create a single APNG file with both the knob and slider, the process would be:

1.  **Add an APNG Library:** Since browsers cannot natively create APNGs, you would need to add a client-side JavaScript library for APNG encoding (e.g., `UPNG.js`).
2.  **Modify the Export Logic:** The `exportSpriteSheets` function in `script.js` would need to be changed. Instead of drawing to two large spritesheet canvases, it would:
    *   Create a new, smaller canvas for each of the 128 frames to hold both the knob and slider side-by-side.
    *   In a loop, draw the knob state and the corresponding slider state onto this single canvas for each frame.
    *   Capture the image data for each of these combined frames.
3.  **Encode and Save:** After the loop, pass the array of captured frame data to the APNG library to encode and then save the resulting file.

**Important Consideration:** Most target applications for these assets (especially audio plugins like Decent Sampler) **do not support APNGs for UI elements**. They are specifically built to work with vertical spritesheets (filmstrips). Before attempting to implement APNG export, ensure your target platform can use it for control animations.
