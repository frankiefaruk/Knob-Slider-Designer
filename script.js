document.addEventListener("DOMContentLoaded", function () {
  const volumeKnob = document.getElementById("volumeKnob");
  const volumeNumber = document.getElementById("volumeNumber");
  const rotatingPart = document.getElementById("rotatingPart");
  const animateBtn = document.getElementById("animateBtn");
  const exportBtn = document.getElementById("exportBtn");
  const resetBtn = document.getElementById("resetBtn");
  const resetSettingsBtn = document.getElementById("resetSettingsBtn");
  const status = document.getElementById("status");
  const hiddenCanvas = document.getElementById("hiddenCanvas");
  const ctx = hiddenCanvas.getContext("2d");
  const uploadInput = document.getElementById("upload-input");

  let dspresetContent = null;
  let dspresetFilename = null;

  // Default settings
  const defaults = {
    fillType: "gradient",
    fillColor: "#333333",
    fillColor2: "#111111",
    knobStrokeColor: "#555555",
    knobStrokeWidth: "0",
    strokeColor: "#cccccc",
    fontColor: "#ffffff",
    currentFont: "Arial",
    fontSize: "48",
    fontWeight: "bold",
    indicatorShape: "line",
    indicatorSize: "10",
    backgroundColor: "#f0f0f0",
    shadowToggle: "off",
    shadowColor: "#000000",
    shadowBlur: "10",
    shadowOffset: "5",
    handlerSize: "15",
    showVolumeNumber: true,
  };

  const fillTypeSelector = document.getElementById("fillType");
  const fillColorInput = document.getElementById("fillColor");
  const fillColor2Input = document.getElementById("fillColor2");
  const fillColor2Group = document.getElementById("fillColor2Group");
  const knobStrokeColorInput = document.getElementById("knobStrokeColor");
  const knobStrokeWidthInput = document.getElementById("knobStrokeWidth");
  const strokeColorInput = document.getElementById("strokeColor");
  const fontColorInput = document.getElementById("fontColor");
  const fontSelector = document.getElementById("fontSelector");
  const fontSizeInput = document.getElementById("fontSize");
  const fontWeightSelector = document.getElementById("fontWeight");
  const showVolumeNumberInput = document.getElementById("showVolumeNumber");
  const indicatorShapeSelector = document.getElementById("indicatorShape");
  const indicatorSizeInput = document.getElementById("indicatorSize");
  const backgroundColorInput = document.getElementById("backgroundColor");
  const shadowToggleSelector = document.getElementById("shadowToggle");
  const shadowColorInput = document.getElementById("shadowColor");
  const shadowBlurInput = document.getElementById("shadowBlur");
  const shadowOffsetInput = document.getElementById("shadowOffset");
  const resetColorInput = document.getElementById("resetColor");
  const shadowColorGroup = document.getElementById("shadowColorGroup");
  const shadowBlurGroup = document.getElementById("shadowBlurGroup");
  const shadowOffsetGroup = document.getElementById("shadowOffsetGroup");

  // Slider Design Controls
  const sliderFillTypeSelector = document.getElementById("sliderFillType");
  const sliderFillColorInput = document.getElementById("sliderFillColor");
  const handlerFillColorInput = document.getElementById("handlerFillColor");
  const handlerStrokeColorInput = document.getElementById("handlerStrokeColor");
  const handlerShapeSelector = document.getElementById("handlerShape");
  const handlerSizeInput = document.getElementById("handlerSize");
  const trackShapeSelector = document.getElementById("trackShape");
  const progressFillCheckbox = document.getElementById("progressFill");
  const sliderStrokeWidthInput = document.getElementById("sliderStrokeWidth");

  // Custom image controls
  const customFillImageGroup = document.getElementById("customFillImageGroup");
  const customFillImageInput = document.getElementById("customFillImage");
  const customImageSizeGroup = document.getElementById("customImageSizeGroup");
  const customImageSizeInput = document.getElementById("customImageSize");
  const customHandlerImageGroup = document.getElementById(
    "customHandlerImageGroup",
  );
  const customHandlerImageInput = document.getElementById("customHandlerImage");
  const customHandlerSizeGroup = document.getElementById(
    "customHandlerSizeGroup",
  );
  const customHandlerSizeInput = document.getElementById("customHandlerSize");

  // Button Design Elements
  const buttonShapeSelector = document.getElementById("buttonShape");
  const buttonSizeInput = document.getElementById("buttonSize");
  const buttonStrokeWidthInput = document.getElementById("buttonStrokeWidth");
  const buttonTextInput = document.getElementById("buttonText");
  const buttonFontSizeInput = document.getElementById("buttonFontSize");
  const buttonCornerRadiusInput = document.getElementById("buttonCornerRadius");
  const buttonShadowToggleSelector =
    document.getElementById("buttonShadowToggle");
  const buttonShadowColorInput = document.getElementById("buttonShadowColor");
  const buttonShadowBlurInput = document.getElementById("buttonShadowBlur");
  const buttonShadowOffsetInput = document.getElementById("buttonShadowOffset");
  const buttonShadowColorGroup = document.getElementById(
    "buttonShadowColorGroup",
  );
  const buttonShadowBlurGroup = document.getElementById(
    "buttonShadowBlurGroup",
  );
  const buttonShadowOffsetGroup = document.getElementById(
    "buttonShadowOffsetGroup",
  );
  const addButtonBtn = document.getElementById("addButtonBtn");
  const clearButtonsBtn = document.getElementById("clearButtonsBtn");
  const buttonPreview = document.getElementById("buttonPreview");

  // Template Library Elements
  const templateNameInput = document.getElementById("templateName");
  const saveTemplateBtn = document.getElementById("saveTemplateBtn");
  const templateSelector = document.getElementById("templateSelector");
  const loadTemplateBtn = document.getElementById("loadTemplateBtn");
  const deleteTemplateBtn = document.getElementById("deleteTemplateBtn");

  // Vertical Slider Elements
  const verticalSliderContainer = document.querySelector(
    ".vertical-slider-container",
  );
  const verticalSliderTrack = document.querySelector(".vertical-slider-track");
  const verticalSliderHandle = document.querySelector(
    ".vertical-slider-handle",
  );

  let isDragging = false;
  let currentVolume = 0;
  const maxVolume = 127;
  let rotationAngle = -135; // Start at -135 degrees (left side)
  let animationInterval = null;

  // Load settings from localStorage or use defaults
  let fillType = localStorage.getItem("fillType") || defaults.fillType;
  let fillColor = localStorage.getItem("fillColor") || fillColorInput.value;
  let fillColor2 = localStorage.getItem("fillColor2") || fillColor2Input.value;
  let knobStrokeColor =
    localStorage.getItem("knobStrokeColor") || knobStrokeColorInput.value;
  let knobStrokeWidth =
    localStorage.getItem("knobStrokeWidth") || knobStrokeWidthInput.value;
  let strokeColor =
    localStorage.getItem("strokeColor") || strokeColorInput.value;
  let fontColor = localStorage.getItem("fontColor") || fontColorInput.value;
  let currentFont = localStorage.getItem("currentFont") || fontSelector.value;
  let fontSize = localStorage.getItem("fontSize") || fontSizeInput.value;
  let fontWeight =
    localStorage.getItem("fontWeight") || fontWeightSelector.value;
  let showVolumeNumber =
    localStorage.getItem("showVolumeNumber") === null
      ? defaults.showVolumeNumber
      : localStorage.getItem("showVolumeNumber") === "true";
  let indicatorShape =
    localStorage.getItem("indicatorShape") || indicatorShapeSelector.value;
  let indicatorSize =
    localStorage.getItem("indicatorSize") || indicatorSizeInput.value;
  let backgroundColor =
    localStorage.getItem("backgroundColor") || backgroundColorInput.value;
  let shadowToggle =
    localStorage.getItem("shadowToggle") || defaults.shadowToggle;
  let shadowColor =
    localStorage.getItem("shadowColor") || shadowColorInput.value;
  let shadowBlur = localStorage.getItem("shadowBlur") || shadowBlurInput.value;
  let shadowOffset =
    localStorage.getItem("shadowOffset") || shadowOffsetInput.value;

  // Slider design settings
  let sliderFillType = localStorage.getItem("sliderFillType") || "flat";
  let sliderFillColor =
    localStorage.getItem("sliderFillColor") || sliderFillColorInput.value;
  let handlerFillColor =
    localStorage.getItem("handlerFillColor") || handlerFillColorInput.value;
  let handlerStrokeColor =
    localStorage.getItem("handlerStrokeColor") || handlerStrokeColorInput.value;
  let handlerShape = localStorage.getItem("handlerShape") || "rectangle";
  let handlerSize = localStorage.getItem("handlerSize") || defaults.handlerSize;
  let trackShape = localStorage.getItem("trackShape") || "rounded";
  let progressFill = localStorage.getItem("progressFill") === "true" || false;
  let sliderStrokeWidth =
    localStorage.getItem("sliderStrokeWidth") || sliderStrokeWidthInput.value;

  // Custom image settings
  let customFillImage = localStorage.getItem("customFillImage") || null;
  let customImageSize = localStorage.getItem("customImageSize") || "100";
  let customHandlerImage = localStorage.getItem("customHandlerImage") || null;
  let customHandlerSize = localStorage.getItem("customHandlerSize") || "50";

  // Button design settings
  let buttonShape = localStorage.getItem("buttonShape") || "circle";
  let buttonSize = localStorage.getItem("buttonSize") || "60";
  let buttonStrokeWidth = localStorage.getItem("buttonStrokeWidth") || "2";
  let buttonText = localStorage.getItem("buttonText") || "Reverb";
  let buttonFontSize = localStorage.getItem("buttonFontSize") || "16";
  let buttonCornerRadius = localStorage.getItem("buttonCornerRadius") || "5";
  let buttonShadowToggle = localStorage.getItem("buttonShadowToggle") || "off";
  let buttonShadowColor =
    localStorage.getItem("buttonShadowColor") || "#000000";
  let buttonShadowBlur = localStorage.getItem("buttonShadowBlur") || "10";
  let buttonShadowOffset = localStorage.getItem("buttonShadowOffset") || "5";
  let buttons = []; // Start with empty buttons array

  // Load existing buttons from localStorage
  const savedButtons = localStorage.getItem("buttons");
  if (savedButtons) {
    buttons = JSON.parse(savedButtons);
    // Ensure all saved buttons have the required color properties
    buttons.forEach((button) => {
      if (!button.fontColor) button.fontColor = fontColor;
      if (!button.strokeColor) button.strokeColor = strokeColor;
    });
  }

  // Set initial values
  fillTypeSelector.value = fillType;
  fillColorInput.value = fillColor;
  fillColor2Input.value = fillColor2;
  knobStrokeColorInput.value = knobStrokeColor;
  knobStrokeWidthInput.value = knobStrokeWidth;
  strokeColorInput.value = strokeColor;
  fontColorInput.value = fontColor;
  fontSelector.value = currentFont;
  fontSizeInput.value = fontSize;
  fontWeightSelector.value = fontWeight;
  showVolumeNumberInput.checked = showVolumeNumber;
  indicatorShapeSelector.value = indicatorShape;
  indicatorSizeInput.value = indicatorSize;
  backgroundColorInput.value = backgroundColor;
  shadowToggleSelector.value = shadowToggle;
  shadowColorInput.value = shadowColor;
  shadowBlurInput.value = shadowBlur;
  shadowOffsetInput.value = shadowOffset;
  document.body.style.backgroundColor = backgroundColor;

  // Set initial custom image values
  customImageSizeInput.value = customImageSize;
  customHandlerSizeInput.value = customHandlerSize;

  // Initial display of fillColor2Group
  if (fillType === "gradient") {
    fillColor2Group.style.display = "block";
  } else {
    fillColor2Group.style.display = "none";
  }

  // Initial display of shadow controls
  if (shadowToggle === "on") {
    shadowColorGroup.style.display = "block";
    shadowBlurGroup.style.display = "block";
    shadowOffsetGroup.style.display = "block";
  } else {
    shadowColorGroup.style.display = "none";
    shadowBlurGroup.style.display = "none";
    shadowOffsetGroup.style.display = "none";
  }

  volumeNumber.textContent = currentVolume;

  fillTypeSelector.addEventListener("change", (e) => {
    fillType = e.target.value;
    localStorage.setItem("fillType", fillType);

    // Show/hide gradient color input
    if (fillType === "gradient") {
      fillColor2Group.style.display = "block";
      customFillImageGroup.style.display = "none";
      customImageSizeGroup.style.display = "none";
    } else if (fillType === "custom") {
      fillColor2Group.style.display = "none";
      customFillImageGroup.style.display = "block";
      customImageSizeGroup.style.display = "block";
    } else {
      fillColor2Group.style.display = "none";
      customFillImageGroup.style.display = "none";
      customImageSizeGroup.style.display = "none";
    }

    updateKnobStyle();
  });

  fillColorInput.addEventListener("input", (e) => {
    fillColor = e.target.value;
    localStorage.setItem("fillColor", fillColor);
    updateKnobStyle();
  });

  fillColor2Input.addEventListener("input", (e) => {
    fillColor2 = e.target.value;
    localStorage.setItem("fillColor2", fillColor2);
    updateKnobStyle();
  });

  customFillImageInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        customFillImage = event.target.result;
        localStorage.setItem("customFillImage", customFillImage);
        updateKnobStyle();
      };
      reader.readAsDataURL(file);
    }
  });

  customImageSizeInput.addEventListener("input", (e) => {
    customImageSize = e.target.value;
    localStorage.setItem("customImageSize", customImageSize);
    updateKnobStyle();
  });

  knobStrokeColorInput.addEventListener("input", (e) => {
    knobStrokeColor = e.target.value;
    localStorage.setItem("knobStrokeColor", knobStrokeColor);
    updateKnobStyle();
  });

  knobStrokeWidthInput.addEventListener("input", (e) => {
    knobStrokeWidth = e.target.value;
    localStorage.setItem("knobStrokeWidth", knobStrokeWidth);
    updateKnobStyle();
  });

  strokeColorInput.addEventListener("input", (e) => {
    strokeColor = e.target.value;
    localStorage.setItem("strokeColor", strokeColor);
    drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
  });

  fontColorInput.addEventListener("input", (e) => {
    fontColor = e.target.value;
    localStorage.setItem("fontColor", fontColor);
    updateKnobStyle();
  });

  fontSelector.addEventListener("change", (e) => {
    currentFont = e.target.value;
    localStorage.setItem("currentFont", currentFont);
    loadGoogleFont(currentFont);
    updateKnobStyle();
  });

  fontSizeInput.addEventListener("input", (e) => {
    fontSize = e.target.value;
    localStorage.setItem("fontSize", fontSize);
    updateKnobStyle();
  });

  fontWeightSelector.addEventListener("change", (e) => {
    fontWeight = e.target.value;
    localStorage.setItem("fontWeight", fontWeight);
    updateKnobStyle();
  });

  showVolumeNumberInput.addEventListener("change", (e) => {
    showVolumeNumber = e.target.checked;
    localStorage.setItem("showVolumeNumber", showVolumeNumber);
    updateKnobStyle();
  });

  indicatorShapeSelector.addEventListener("change", (e) => {
    indicatorShape = e.target.value;
    localStorage.setItem("indicatorShape", indicatorShape);
    drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
  });

  indicatorSizeInput.addEventListener("input", (e) => {
    indicatorSize = e.target.value;
    localStorage.setItem("indicatorSize", indicatorSize);
    drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
  });

  backgroundColorInput.addEventListener("input", (e) => {
    backgroundColor = e.target.value;
    localStorage.setItem("backgroundColor", backgroundColor);
    document.body.style.backgroundColor = e.target.value;
  });

  shadowToggleSelector.addEventListener("change", (e) => {
    shadowToggle = e.target.value;
    localStorage.setItem("shadowToggle", shadowToggle);

    // Show/hide shadow controls
    if (shadowToggle === "on") {
      shadowColorGroup.style.display = "block";
      shadowBlurGroup.style.display = "block";
      shadowOffsetGroup.style.display = "block";
    } else {
      shadowColorGroup.style.display = "none";
      shadowBlurGroup.style.display = "none";
      shadowOffsetGroup.style.display = "none";
    }

    updateKnobStyle();
  });

  shadowColorInput.addEventListener("input", (e) => {
    shadowColor = e.target.value;
    localStorage.setItem("shadowColor", shadowColor);
    updateKnobStyle();
  });

  shadowBlurInput.addEventListener("input", (e) => {
    shadowBlur = e.target.value;
    localStorage.setItem("shadowBlur", shadowBlur);
    updateKnobStyle();
  });

  shadowOffsetInput.addEventListener("input", (e) => {
    shadowOffset = e.target.value;
    localStorage.setItem("shadowOffset", shadowOffset);
    updateKnobStyle();
  });

  resetColorInput.addEventListener("input", (e) => {
    const newColor = e.target.value;

    // Update all color variables
    fillColor = newColor;
    fillColor2 = newColor;
    knobStrokeColor = newColor;
    strokeColor = newColor;
    fontColor = newColor;
    shadowColor = newColor;
    sliderFillColor = newColor;
    handlerFillColor = newColor;
    handlerStrokeColor = newColor;

    // Update UI controls
    fillColorInput.value = newColor;
    fillColor2Input.value = newColor;
    knobStrokeColorInput.value = newColor;
    strokeColorInput.value = newColor;
    fontColorInput.value = newColor;
    shadowColorInput.value = newColor;
    sliderFillColorInput.value = newColor;
    handlerFillColorInput.value = newColor;
    handlerStrokeColorInput.value = newColor;

    // Update knob and slider appearance
    updateKnobStyle();
    drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
    updateSliderAppearance();
  });

  uploadInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        dspresetContent = event.target.result;
        dspresetFilename = file.name;
        status.textContent = `File "${file.name}" uploaded.`;
        setTimeout(() => {
          status.textContent = "";
        }, 3000);
      };
      reader.readAsText(file);
    }
  });

  // Slider design event listeners
  sliderFillTypeSelector.addEventListener("change", (e) => {
    sliderFillType = e.target.value;
    localStorage.setItem("sliderFillType", sliderFillType);
    updateSliderAppearance();
  });

  sliderFillColorInput.addEventListener("input", (e) => {
    sliderFillColor = e.target.value;
    localStorage.setItem("sliderFillColor", sliderFillColor);
    updateSliderAppearance();
  });

  handlerFillColorInput.addEventListener("input", (e) => {
    handlerFillColor = e.target.value;
    localStorage.setItem("handlerFillColor", handlerFillColor);
    updateSliderAppearance();
  });

  handlerStrokeColorInput.addEventListener("input", (e) => {
    handlerStrokeColor = e.target.value;
    localStorage.setItem("handlerStrokeColor", handlerStrokeColor);
    updateSliderAppearance();
  });

  handlerShapeSelector.addEventListener("change", (e) => {
    handlerShape = e.target.value;
    localStorage.setItem("handlerShape", handlerShape);
    updateSliderAppearance();
  });

  handlerSizeInput.addEventListener("input", (e) => {
    handlerSize = e.target.value;
    localStorage.setItem("handlerSize", handlerSize);
    updateSliderAppearance();
  });

  trackShapeSelector.addEventListener("change", (e) => {
    trackShape = e.target.value;
    localStorage.setItem("trackShape", trackShape);
    updateSliderAppearance();
  });

  sliderStrokeWidthInput.addEventListener("input", (e) => {
    sliderStrokeWidth = e.target.value;
    localStorage.setItem("sliderStrokeWidth", sliderStrokeWidth);
    updateSliderAppearance();
  });

  progressFillCheckbox.addEventListener("change", (e) => {
    progressFill = e.target.checked;
    localStorage.setItem("progressFill", progressFill);
    updateSliderAppearance();
  });

  // Set initial slider design values
  sliderFillTypeSelector.value = sliderFillType;
  sliderFillColorInput.value = sliderFillColor;
  handlerFillColorInput.value = handlerFillColor;
  handlerStrokeColorInput.value = handlerStrokeColor;
  handlerShapeSelector.value = handlerShape;
  handlerSizeInput.value = handlerSize;
  trackShapeSelector.value = trackShape;
  progressFillCheckbox.checked = progressFill;
  sliderStrokeWidthInput.value = sliderStrokeWidth;

  // Set initial button design values
  buttonShapeSelector.value = buttonShape;
  buttonSizeInput.value = buttonSize;
  buttonStrokeWidthInput.value = buttonStrokeWidth;
  buttonTextInput.value = buttonText;
  buttonFontSizeInput.value = buttonFontSize;
  buttonCornerRadiusInput.value = buttonCornerRadius;
  buttonShadowToggleSelector.value = buttonShadowToggle;
  buttonShadowColorInput.value = buttonShadowColor;
  buttonShadowBlurInput.value = buttonShadowBlur;
  buttonShadowOffsetInput.value = buttonShadowOffset;

  // Initial display of button shadow controls
  if (buttonShadowToggle === "on") {
    buttonShadowColorGroup.style.display = "block";
    buttonShadowBlurGroup.style.display = "block";
    buttonShadowOffsetGroup.style.display = "block";
  } else {
    buttonShadowColorGroup.style.display = "none";
    buttonShadowBlurGroup.style.display = "none";
    buttonShadowOffsetGroup.style.display = "none";
  }

  // Button design event listeners
  buttonShapeSelector.addEventListener("change", (e) => {
    buttonShape = e.target.value;
    localStorage.setItem("buttonShape", buttonShape);
    updateButtonPreview();
  });

  buttonSizeInput.addEventListener("input", (e) => {
    buttonSize = e.target.value;
    localStorage.setItem("buttonSize", buttonSize);
    updateButtonPreview();
  });

  buttonStrokeWidthInput.addEventListener("input", (e) => {
    buttonStrokeWidth = e.target.value;
    localStorage.setItem("buttonStrokeWidth", buttonStrokeWidth);
    updateButtonPreview();
  });

  buttonTextInput.addEventListener("input", (e) => {
    buttonText = e.target.value;
    localStorage.setItem("buttonText", buttonText);
    updateButtonPreview();
  });

  buttonFontSizeInput.addEventListener("input", (e) => {
    buttonFontSize = e.target.value;
    localStorage.setItem("buttonFontSize", buttonFontSize);
    updateButtonPreview();
  });

  buttonCornerRadiusInput.addEventListener("input", (e) => {
    buttonCornerRadius = e.target.value;
    localStorage.setItem("buttonCornerRadius", buttonCornerRadius);
    updateButtonPreview();
  });

  buttonShadowToggleSelector.addEventListener("change", (e) => {
    buttonShadowToggle = e.target.value;
    localStorage.setItem("buttonShadowToggle", buttonShadowToggle);

    // Show/hide button shadow controls
    if (buttonShadowToggle === "on") {
      buttonShadowColorGroup.style.display = "block";
      buttonShadowBlurGroup.style.display = "block";
      buttonShadowOffsetGroup.style.display = "block";
    } else {
      buttonShadowColorGroup.style.display = "none";
      buttonShadowBlurGroup.style.display = "none";
      buttonShadowOffsetGroup.style.display = "none";
    }

    updateButtonPreview();
  });

  buttonShadowColorInput.addEventListener("input", (e) => {
    buttonShadowColor = e.target.value;
    localStorage.setItem("buttonShadowColor", buttonShadowColor);
    updateButtonPreview();
  });

  buttonShadowBlurInput.addEventListener("input", (e) => {
    buttonShadowBlur = e.target.value;
    localStorage.setItem("buttonShadowBlur", buttonShadowBlur);
    updateButtonPreview();
  });

  buttonShadowOffsetInput.addEventListener("input", (e) => {
    buttonShadowOffset = e.target.value;
    localStorage.setItem("buttonShadowOffset", buttonShadowOffset);
    updateButtonPreview();
  });

  addButtonBtn.addEventListener("click", addButton);
  clearButtonsBtn.addEventListener("click", clearButtons);

  // Initialize button preview (empty by default)
  updateButtonPreview();

  loadTemplates();

  // Button functions
  function updateButtonPreview() {
    // Clear existing preview
    buttonPreview.innerHTML = "";

    // Only display existing buttons (no preview element by default)
    buttons.forEach((button, index) => {
      const buttonElement = createButtonElement(button, index);
      buttonPreview.appendChild(buttonElement);
    });
  }

  function createButtonPreviewElement(settings) {
    const container = document.createElement("div");
    container.className = "toggle-button";
    container.style.marginBottom = "20px";

    const statesContainer = document.createElement("div");
    statesContainer.className = "toggle-button-state";

    // Off state
    const offState = createButtonState("Off", settings, false);
    statesContainer.appendChild(offState);

    // On state
    const onState = createButtonState("On", settings, true);
    statesContainer.appendChild(onState);

    container.appendChild(statesContainer);
    return container;
  }

  function createButtonState(label, settings, isOn) {
    const stateContainer = document.createElement("div");
    stateContainer.className = "toggle-button-state-row";

    const shapeElement = document.createElement("div");
    shapeElement.className = `toggle-button-shape ${settings.shape} ${isOn ? "on" : "off"}`;

    // Set dimensions
    shapeElement.style.width = `${settings.size}px`;
    shapeElement.style.height = `${settings.size}px`;
    shapeElement.style.borderWidth = `${settings.strokeWidth}px`;

    // Set colors
    if (isOn) {
      shapeElement.style.backgroundColor = settings.fontColor;
      shapeElement.style.borderColor = settings.fontColor;
    } else {
      shapeElement.style.backgroundColor = "transparent";
      shapeElement.style.borderColor = settings.strokeColor;
    }

    // Set corner radius for rectangles
    if (settings.shape === "rectangle") {
      shapeElement.style.borderRadius = `${settings.cornerRadius}px`;
    }

    // Apply drop shadow if enabled (using the same system as knob drop shadow)
    if (buttonShadowToggle === "on") {
      const blur = parseInt(buttonShadowBlur);
      const offset = parseInt(buttonShadowOffset);
      shapeElement.style.boxShadow = `${offset}px ${offset}px ${blur}px ${buttonShadowColor}`;
    } else {
      shapeElement.style.boxShadow = "none";
    }

    stateContainer.appendChild(shapeElement);

    // Add text element to the right of the button
    const textElement = document.createElement("div");
    textElement.className = "toggle-button-text";
    textElement.textContent = settings.text;
    textElement.style.fontSize = `${settings.fontSize}px`;
    textElement.style.color = isOn ? settings.fontColor : settings.strokeColor;

    stateContainer.appendChild(textElement);
    return stateContainer;
  }

  function createButtonElement(button, index) {
    const container = document.createElement("div");
    container.className = "toggle-button";
    container.dataset.index = index;

    const statesContainer = document.createElement("div");
    statesContainer.className = "toggle-button-state";

    // Off state first (top)
    const offState = createButtonState("Off", button, false);
    statesContainer.appendChild(offState);

    // On state second (bottom)
    const onState = createButtonState("On", button, true);
    statesContainer.appendChild(onState);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginTop = "10px";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.fontSize = "12px";
    deleteBtn.addEventListener("click", () => deleteButton(index));

    container.appendChild(statesContainer);
    container.appendChild(deleteBtn);
    return container;
  }

  function addButton() {
    const newButton = {
      shape: buttonShape,
      size: parseInt(buttonSize),
      strokeWidth: parseInt(buttonStrokeWidth),
      text: buttonText,
      fontSize: parseInt(buttonFontSize),
      cornerRadius: parseInt(buttonCornerRadius),
      fontColor: fontColor,
      strokeColor: strokeColor,
    };

    buttons.push(newButton);
    localStorage.setItem("buttons", JSON.stringify(buttons));
    updateButtonPreview();

    status.textContent = `Button "${buttonText}" added.`;
    setTimeout(() => {
      status.textContent = "";
    }, 3000);
  }

  function deleteButton(index) {
    buttons.splice(index, 1);
    localStorage.setItem("buttons", JSON.stringify(buttons));
    updateButtonPreview();

    status.textContent = "Button deleted.";
    setTimeout(() => {
      status.textContent = "";
    }, 3000);
  }

  function clearButtons() {
    if (buttons.length === 0) {
      status.textContent = "No buttons to clear.";
      setTimeout(() => {
        status.textContent = "";
      }, 3000);
      return;
    }

    if (confirm("Are you sure you want to clear all buttons?")) {
      buttons = [];
      localStorage.setItem("buttons", JSON.stringify(buttons));
      updateButtonPreview();

      status.textContent = "All buttons cleared.";
      setTimeout(() => {
        status.textContent = "";
      }, 3000);
    }
  }

  function updateKnobStyle() {
    // Reset background properties to avoid conflicts between fill types
    volumeKnob.style.backgroundImage = "none";
    volumeKnob.style.backgroundSize = "cover"; // Default size

    switch (fillType) {
      case "flat":
        volumeKnob.style.background = fillColor;
        break;
      case "gradient":
        volumeKnob.style.background = `radial-gradient(circle, ${fillColor}, ${fillColor2})`;
        break;
      case "transparent":
        volumeKnob.style.background = "transparent";
        break;
      case "custom":
        if (customFillImage) {
          volumeKnob.style.backgroundColor = "transparent"; // Ensure image is not obscured
          volumeKnob.style.backgroundImage = `url(${customFillImage})`;
          volumeKnob.style.backgroundSize = `${customImageSize}%`;
        } else {
          // Fallback to flat color if no custom image is available
          volumeKnob.style.background = fillColor;
        }
        break;
      default:
        // Fallback for any unexpected fillType value
        volumeKnob.style.background = `radial-gradient(circle, ${fillColor}, #111)`;
    }
    volumeNumber.style.color = fontColor;
    volumeNumber.style.fontFamily = currentFont;
    volumeNumber.style.fontSize = `${fontSize}px`;
    volumeNumber.style.fontWeight = fontWeight;
    volumeNumber.style.display = showVolumeNumber ? "block" : "none";
    rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

    // Apply knob stroke
    const strokeWidth = parseInt(knobStrokeWidth);
    if (strokeWidth > 0) {
      volumeKnob.style.border = `${strokeWidth}px solid ${knobStrokeColor}`;
      volumeKnob.style.boxSizing = "border-box";
    } else {
      volumeKnob.style.border = "none";
    }

    // Apply drop shadow
    if (shadowToggle === "on") {
      const blur = parseInt(shadowBlur);
      const offset = parseInt(shadowOffset);
      volumeKnob.style.boxShadow = `${offset}px ${offset}px ${blur}px ${shadowColor}`;
    } else {
      volumeKnob.style.boxShadow = "none";
    }

    updateSliderAppearance();
  }

  updateKnobStyle();
  drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
  updateSliderAppearance();

  function loadGoogleFont(font) {
    if (font !== "Arial") {
      const link = document.createElement("link");
      link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@400;700&display=swap`;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }

  function drawIndicator(parent, shape, color, size) {
    // Clear existing indicator
    const existingIndicator = parent.querySelector(".volume-marker");
    if (existingIndicator) {
      existingIndicator.remove();
    }

    const indicator = document.createElement("div");
    indicator.className = "volume-marker";

    if (shape === "line") {
      indicator.style.width = `${size / 2.5}px`;
      indicator.style.height = `${size * 1.5}px`;
      indicator.style.backgroundColor = color;
      indicator.style.borderRadius = `${size / 5}px`;
    } else if (shape === "circle") {
      indicator.style.width = `${size}px`;
      indicator.style.height = `${size}px`;
      indicator.style.backgroundColor = color;
      indicator.style.borderRadius = "50%";
    } else if (shape === "triangle") {
      indicator.style.width = "0";
      indicator.style.height = "0";
      indicator.style.borderLeft = `${size / 2}px solid transparent`;
      indicator.style.borderRight = `${size / 2}px solid transparent`;
      indicator.style.borderBottom = `${size}px solid ${color}`;
      indicator.style.backgroundColor = "transparent";
    } else if (shape === "arrow") {
      indicator.style.width = "0";
      indicator.style.height = "0";
      indicator.style.borderLeft = `${size / 2}px solid transparent`;
      indicator.style.borderRight = `${size / 2}px solid transparent`;
      indicator.style.borderBottom = `${size}px solid ${color}`;
      indicator.style.backgroundColor = "transparent";
      const innerArrow = document.createElement("div");
      innerArrow.style.position = "absolute";
      innerArrow.style.top = `${size / 2.5}px`;
      innerArrow.style.left = `-${size / 2.5}px`;
      innerArrow.style.width = "0";
      innerArrow.style.height = "0";
      innerArrow.style.borderLeft = `${size / 5}px solid transparent`;
      innerArrow.style.borderRight = `${size / 5}px solid transparent`;
      innerArrow.style.borderBottom = `${size / 2}px solid ${fillColor}`;
      indicator.appendChild(innerArrow);
    }

    parent.appendChild(indicator);
  }

  // Initialize the knob position
  rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

  // Vertical Slider Logic
  let isDraggingSlider = false;

  verticalSliderHandle.addEventListener("mousedown", startSliderDrag);
  document.addEventListener("mousemove", dragSlider);
  document.addEventListener("mouseup", endSliderDrag);

  verticalSliderHandle.addEventListener(
    "touchstart",
    handleTouch(startSliderDrag),
  );
  document.addEventListener("touchmove", handleTouch(dragSlider));
  document.addEventListener("touchend", endSliderDrag);

  function startSliderDrag(e) {
    isDraggingSlider = true;
    updateSliderVolume(e);
  }

  function endSliderDrag() {
    isDraggingSlider = false;
  }

  function dragSlider(e) {
    if (isDraggingSlider) {
      updateSliderVolume(e);
    }
  }

  function updateSliderVolume(e) {
    const rect = verticalSliderTrack.getBoundingClientRect();
    const handleHeight = verticalSliderHandle.offsetHeight;
    let clientY = e.clientY;
    if (e.touches) {
      clientY = e.touches[0].clientY;
    }

    let offsetY = clientY - rect.top;
    let percentage = 1 - offsetY / rect.height;
    percentage = Math.max(0, Math.min(1, percentage));

    const volume = Math.round(percentage * 100);
    updateVolumeFromSlider(volume);
  }

  function updateVolumeFromSlider(volume) {
    currentVolume = Math.round((volume / 100) * maxVolume);
    volumeNumber.textContent = currentVolume;
    rotationAngle = (currentVolume / maxVolume) * 270 - 135;
    rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

    const sliderPercentage = currentVolume / maxVolume;
    const handlePosition =
      (1 - sliderPercentage) *
      (verticalSliderTrack.offsetHeight - verticalSliderHandle.offsetHeight);
    verticalSliderHandle.style.top = `${handlePosition}px`;

    // Update progress fill if checkbox is checked
    updateProgressFill();
  }

  // Set initial slider position
  const initialSliderPercentage = currentVolume / maxVolume;
  const initialHandlePosition =
    (1 - initialSliderPercentage) *
    (verticalSliderTrack.offsetHeight - verticalSliderHandle.offsetHeight);
  verticalSliderHandle.style.top = `${initialHandlePosition}px`;

  function updateSliderAppearance() {
    // Remove single-line class first
    verticalSliderTrack.classList.remove("single-line");

    // Update track appearance based on track shape
    switch (trackShape) {
      case "rectangle":
        verticalSliderTrack.style.borderRadius = "0";
        verticalSliderTrack.style.background =
          sliderFillType === "transparent" ? "transparent" : sliderFillColor;
        verticalSliderTrack.style.border = "none";
        break;
      case "rounded":
        verticalSliderTrack.style.borderRadius = "5px";
        verticalSliderTrack.style.background =
          sliderFillType === "transparent" ? "transparent" : sliderFillColor;
        verticalSliderTrack.style.border = "none";
        break;
      case "progress":
        verticalSliderTrack.style.borderRadius = "5px";
        verticalSliderTrack.style.background =
          sliderFillType === "transparent" ? "transparent" : sliderFillColor;
        verticalSliderTrack.style.border = "none";
        break;
      case "stroke":
        verticalSliderTrack.style.borderRadius = "0";
        verticalSliderTrack.style.background = "transparent";
        verticalSliderTrack.style.border = `${sliderStrokeWidth}px solid ${sliderFillColor}`;
        break;
      case "singleLine":
        verticalSliderTrack.style.borderRadius = "0";
        verticalSliderTrack.style.background = "transparent";
        verticalSliderTrack.style.border = "none";
        verticalSliderTrack.classList.add("single-line");
        // Update single line color and width
        verticalSliderTrack.style.setProperty(
          "--single-line-color",
          sliderFillColor,
        );
        verticalSliderTrack.style.setProperty(
          "--single-line-width",
          `${sliderStrokeWidth}px`,
        );
        break;
    }

    // Update handle appearance
    verticalSliderHandle.style.backgroundColor = handlerFillColor;

    // Apply handler stroke if specified
    if (handlerStrokeColor && handlerStrokeColor !== "#000000") {
      verticalSliderHandle.style.border = `1px solid ${handlerStrokeColor}`;
    } else {
      verticalSliderHandle.style.border = "none";
    }

    // Update handle shape - reset all shape properties first
    verticalSliderHandle.style.borderRadius = "3px";
    verticalSliderHandle.style.clipPath = "none";
    verticalSliderHandle.style.zIndex = "2"; // Ensure handle is on top layer

    const size = parseInt(handlerSize);

    switch (handlerShape) {
      case "rectangle":
        verticalSliderHandle.style.borderRadius = "3px";
        verticalSliderHandle.style.height = `${size}px`;
        verticalSliderHandle.style.width = `${size * 2}px`;
        break;
      case "circle":
        verticalSliderHandle.style.borderRadius = "50%";
        verticalSliderHandle.style.height = `${size}px`;
        verticalSliderHandle.style.width = `${size}px`;
        break;
      case "triangle":
        // Triangle shape requires CSS clip-path
        verticalSliderHandle.style.borderRadius = "0";
        verticalSliderHandle.style.clipPath =
          "polygon(50% 0%, 0% 100%, 100% 100%)";
        verticalSliderHandle.style.height = `${size}px`;
        verticalSliderHandle.style.width = `${size}px`;
        break;
    }

    // Apply shadow if enabled
    if (shadowToggle === "on") {
      const blur = parseInt(shadowBlur);
      const offset = parseInt(shadowOffset);
      verticalSliderHandle.style.boxShadow = `${offset}px ${offset}px ${blur}px ${shadowColor}`;
    } else {
      verticalSliderHandle.style.boxShadow = "none";
    }

    // Update progress fill for progress track type
    updateProgressFill();
  }

  function updateProgressFill() {
    // This function now manages the progress fill element lifecycle.
    // It creates/removes the element as needed and updates its style.
    let progressFillEl = verticalSliderTrack.querySelector(".progress-fill");

    // If progress fill checkbox is not checked, ensure the fill is removed and stop.
    if (!progressFill) {
      if (progressFillEl) {
        progressFillEl.remove();
      }
      return;
    }

    // If progress fill is enabled, ensure the fill element exists.
    if (!progressFillEl) {
      progressFillEl = document.createElement("div");
      progressFillEl.className = "progress-fill";
      progressFillEl.style.position = "absolute";
      progressFillEl.style.bottom = "0";
      progressFillEl.style.left = "0";
      progressFillEl.style.width = "100%";
      progressFillEl.style.borderRadius = "5px"; // Match track's rounded corners
      progressFillEl.style.zIndex = "1";
      progressFillEl.style.transition = "height 0.1s ease-out"; // For smooth animation
      verticalSliderTrack.appendChild(progressFillEl);
    }

    // Update dynamic properties: height based on volume, and color.
    const fillHeight = (currentVolume / maxVolume) * 100;
    progressFillEl.style.height = `${fillHeight}%`;
    progressFillEl.style.backgroundColor = sliderFillColor;
  }

  // Add event listeners
  volumeKnob.addEventListener("mousedown", startDrag);
  document.addEventListener("mousemove", drag);
  document.addEventListener("mouseup", endDrag);

  // Touch support
  volumeKnob.addEventListener("touchstart", handleTouch(startDrag));
  document.addEventListener("touchmove", handleTouch(drag));
  document.addEventListener("touchend", endDrag);

  // Button event listeners
  animateBtn.addEventListener("click", startAnimation);
  exportBtn.addEventListener("click", exportSpriteSheets);
  resetBtn.addEventListener("click", resetVolume);
  resetSettingsBtn.addEventListener("click", resetToDefaults);

  // Auto-save on exit
  window.addEventListener("beforeunload", () => {
    const settings = {
      fillType,
      fillColor,
      fillColor2,
      knobStrokeColor,
      knobStrokeWidth,
      strokeColor,
      fontColor,
      currentFont,
      fontSize,
      fontWeight,
      showVolumeNumber,
      indicatorShape,
      indicatorSize,
      backgroundColor,
      shadowToggle,
      shadowColor,
      shadowBlur,
      shadowOffset,
      sliderFillType,
      sliderFillColor,
      handlerFillColor,
      handlerStrokeColor,
      handlerShape,
      handlerSize,
      trackShape,
      progressFill,
      sliderStrokeWidth,
      customFillImage,
      customImageSize,
      customHandlerImage,
      customHandlerSize,
    };

    for (const [key, value] of Object.entries(settings)) {
      if (value !== null && value !== undefined) {
        localStorage.setItem(key, value);
      }
    }
  });

  function handleTouch(fn) {
    return function (e) {
      const touch = e.touches[0];
      const event = new MouseEvent(e.type, {
        clientX: touch.clientX,
        clientY: touch.clientY,
      });
      fn(event);
      e.preventDefault();
    };
  }

  function startDrag(e) {
    // Disable animation while manual control is active
    if (animationInterval) {
      clearInterval(animationInterval);
      animationInterval = null;
      animateBtn.disabled = false;
      exportBtn.disabled = false;
    }

    isDragging = true;
    updateVolume(e);
  }

  function endDrag() {
    isDragging = false;
  }

  function drag(e) {
    if (isDragging) {
      updateVolume(e);
    }
  }

  function updateVolume(e) {
    const rect = volumeKnob.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate angle in radians
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    let angle = Math.atan2(deltaY, deltaX);

    // Convert to degrees and normalize to 0-360
    // We want 0° to be at the left (270° in standard position)
    angle = angle * (180 / Math.PI) + 180; // Add 180 to shift from top to left
    if (angle < 0) angle += 360;

    // Map angle to volume (0-127) across a 270° arc from left to right
    let volume;
    if (angle >= 0 && angle <= 270) {
      // Main range from left (0°) to right (270°)
      volume = Math.round((angle / 270) * maxVolume);
    } else {
      // Handle the wrap-around case
      if (angle < 0) {
        volume = 0; // Far left position
      } else {
        volume = maxVolume; // Far right position
      }
    }

    // Clamp value between 0 and 127
    volume = Math.max(0, Math.min(maxVolume, volume));

    // Update volume if it changed
    if (currentVolume !== volume) {
      currentVolume = volume;
      volumeNumber.textContent = volume;

      // Calculate rotation for the knob (270 degrees for full range)
      // 0 volume = -135 degrees (left), 127 volume = +135 degrees (right)
      rotationAngle = (volume / maxVolume) * 270 - 135;

      // Apply rotation to the rotating part only
      rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

      // Update vertical slider
      const sliderPercentage = currentVolume / maxVolume;
      const handlePosition =
        (1 - sliderPercentage) *
        (verticalSliderTrack.offsetHeight - verticalSliderHandle.offsetHeight);
      verticalSliderHandle.style.top = `${handlePosition}px`;

      // Update progress fill if track shape is progress
      if (trackShape === "progress") {
        updateProgressFill();
      }
    }
  }

  function startAnimation() {
    // Disable buttons during animation
    animateBtn.disabled = true;
    exportBtn.disabled = true;
    rotatingPart.style.transition = "none";

    // Reset volume to 0 first
    currentVolume = 0;
    volumeNumber.textContent = currentVolume;
    rotationAngle = -135;
    rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

    // Start increasing volume gradually
    animationInterval = setInterval(() => {
      if (currentVolume < maxVolume) {
        currentVolume++;
        volumeNumber.textContent = currentVolume;

        // Calculate rotation for the knob
        rotationAngle = (currentVolume / maxVolume) * 270 - 135;
        rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

        // Update vertical slider
        const sliderPercentage = currentVolume / maxVolume;
        const handlePosition =
          (1 - sliderPercentage) *
          (verticalSliderTrack.offsetHeight -
            verticalSliderHandle.offsetHeight);
        verticalSliderHandle.style.top = `${handlePosition}px`;

        // Update progress fill if track shape is progress
        if (trackShape === "progress") {
          updateProgressFill();
        }
      } else {
        // Animation complete
        clearInterval(animationInterval);
        animationInterval = null;
        animateBtn.disabled = false;
        exportBtn.disabled = false;
        rotatingPart.style.transition = "transform 0.1s ease-out";
      }
    }, 50); // Adjust speed by changing the interval (ms)
  }

  function resetVolume() {
    // Stop any ongoing animation
    if (animationInterval) {
      clearInterval(animationInterval);
      animationInterval = null;
      animateBtn.disabled = false;
      exportBtn.disabled = false;
    }

    // Reset to zero
    currentVolume = 0;
    volumeNumber.textContent = currentVolume;
    rotationAngle = -135;
    rotatingPart.style.transform = `rotate(${rotationAngle}deg)`;

    // Reset vertical slider
    const handlePosition =
      verticalSliderTrack.offsetHeight - verticalSliderHandle.offsetHeight;
    verticalSliderHandle.style.top = `${handlePosition}px`;

    // Update progress fill if track shape is progress
    if (trackShape === "progress") {
      updateProgressFill();
    }
  }

  // Helper function to find the bounding box of non-transparent pixels in canvas
  function getBoundingBox(canvas) {
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    let minX = canvas.width;
    let minY = canvas.height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const index = (y * canvas.width + x) * 4;
        const alpha = data[index + 3];

        if (alpha > 0) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    }

    if (maxX === -1) {
      return null; // No non-transparent pixels found
    }

    return {
      x: minX,
      y: minY,
      width: maxX - minX + 1,
      height: maxY - minY + 1,
    };
  }

  // Helper function to crop canvas to its bounding box
  function cropCanvas(sourceCanvas) {
    const bbox = getBoundingBox(sourceCanvas);
    if (!bbox) {
      // Return minimal 1x1 canvas if no content
      const emptyCanvas = document.createElement("canvas");
      emptyCanvas.width = 1;
      emptyCanvas.height = 1;
      return emptyCanvas;
    }

    const croppedCanvas = document.createElement("canvas");
    croppedCanvas.width = bbox.width;
    croppedCanvas.height = bbox.height;
    const croppedCtx = croppedCanvas.getContext("2d");

    croppedCtx.drawImage(
      sourceCanvas,
      bbox.x,
      bbox.y,
      bbox.width,
      bbox.height,
      0,
      0,
      bbox.width,
      bbox.height,
    );

    return croppedCanvas;
  }

  // Updated exportSpriteSheets function with proper transparent space removal
  async function exportSpriteSheets() {
    // Disable buttons during export
    animateBtn.disabled = true;
    exportBtn.disabled = true;
    resetBtn.disabled = true;
    status.textContent = "Preparing frames...";

    try {
      const zip = new JSZip();

      if (dspresetContent && dspresetFilename) {
        const resetColor = document.getElementById("resetColor").value;
        const colorHex = resetColor.replace("#", "").toUpperCase();
        const modifiedDspresetContent = dspresetContent.replace(
          /textColor=\"[0-9A-F]+\"/gi,
          `textColor="FF${colorHex}"`,
        );
        zip.file(dspresetFilename, modifiedDspresetContent);
      }
      const frameCount = maxVolume + 1;

      // --- 1. KNOB SLIDER WITH CROPPING ---
      status.textContent = "Rendering and cropping knob slider frames...";

      // First pass: render all frames and find maximum dimensions after cropping
      const knobFrames = [];
      let maxCroppedWidth = 0;
      let maxCroppedHeight = 0;

      // Create a large temporary canvas for rendering each frame
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = 400; // Large enough to capture everything
      tempCanvas.height = 400;
      const tempCtx = tempCanvas.getContext("2d");

      // Pre-load custom fill image if it's selected
      let customFillImageObject = null;
      if (fillType === "custom" && customFillImage) {
        customFillImageObject = new Image();
        customFillImageObject.src = customFillImage;
        await customFillImageObject.decode(); // Ensure image is loaded before rendering
      }

      const strokeWidthInt = parseInt(knobStrokeWidth) || 0;
      const shadowBlurInt =
        shadowToggle === "on" ? parseInt(shadowBlur) || 0 : 0;
      const shadowOffsetInt =
        shadowToggle === "on" ? parseInt(shadowOffset) || 0 : 0;
      const margin = Math.max(
        strokeWidthInt,
        shadowBlurInt + shadowOffsetInt,
        20,
      );
      const knobRadius = 100;

      for (let i = 0; i < frameCount; i++) {
        status.textContent = `Cropping knob frame ${i + 1} of ${frameCount}...`;

        const volume = i;
        const rotation = (volume / maxVolume) * 270 - 135;

        // Clear the canvas with transparency
        tempCtx.clearRect(0, 0, tempCanvas.width, tempCanvas.height);

        // Save context state
        tempCtx.save();
        tempCtx.translate(200, 200); // Center of large canvas

        // Apply drop shadow to the entire knob
        if (shadowToggle === "on") {
          tempCtx.shadowColor = shadowColor;
          tempCtx.shadowOffsetX = shadowOffsetInt;
          tempCtx.shadowOffsetY = shadowOffsetInt;
          tempCtx.shadowBlur = shadowBlurInt;
        }

        // Draw the knob background
        tempCtx.beginPath();
        tempCtx.arc(0, 0, knobRadius, 0, Math.PI * 2);

        if (fillType === "custom" && customFillImageObject) {
          // Custom image fill
          tempCtx.save();
          tempCtx.clip(); // Clip to the circular path
          const imgWidth = customFillImageObject.width;
          const imgHeight = customFillImageObject.height;
          const size = (parseInt(customImageSize) / 100) * knobRadius * 2;
          const x = -size / 2;
          const y = -size / 2;
          tempCtx.drawImage(customFillImageObject, x, y, size, size);
          tempCtx.restore();
        } else {
          // Standard color/gradient fill
          let canvasBackgroundStyle;
          switch (fillType) {
            case "flat":
              canvasBackgroundStyle = fillColor;
              break;
            case "gradient":
              const gradient = tempCtx.createRadialGradient(
                0,
                0,
                0,
                0,
                0,
                knobRadius,
              );
              gradient.addColorStop(0, fillColor);
              gradient.addColorStop(1, fillColor2);
              canvasBackgroundStyle = gradient;
              break;
            case "transparent":
              canvasBackgroundStyle = "transparent";
              break;
            default:
              canvasBackgroundStyle = fillColor;
          }
          tempCtx.fillStyle = canvasBackgroundStyle;
          tempCtx.fill();
        }

        // Reset shadow for inner elements
        tempCtx.shadowColor = "transparent";
        tempCtx.shadowOffsetX = 0;
        tempCtx.shadowOffsetY = 0;
        tempCtx.shadowBlur = 0;

        // Draw knob stroke if applicable
        if (strokeWidthInt > 0) {
          tempCtx.lineWidth = strokeWidthInt;
          tempCtx.strokeStyle = knobStrokeColor;
          tempCtx.stroke();
        }

        // Apply rotation for the indicator
        tempCtx.rotate((rotation * Math.PI) / 180);
        drawIndicatorOnCanvas(
          tempCtx,
          indicatorShape,
          strokeColor,
          fillColor,
          indicatorSize,
          knobRadius,
        );
        tempCtx.rotate((-rotation * Math.PI) / 180);

        tempCtx.restore();

        // Draw the volume number (always upright)
        if (showVolumeNumber) {
          tempCtx.font = `${fontWeight} ${fontSize}px "${currentFont}"`;
          tempCtx.fillStyle = fontColor;
          tempCtx.textAlign = "center";
          tempCtx.textBaseline = "middle";
          tempCtx.fillText(volume.toString(), 200, 200);
        }

        // Crop this frame to remove transparent space
        const croppedFrame = cropCanvas(tempCanvas);
        knobFrames.push(croppedFrame);

        // Track maximum dimensions
        maxCroppedWidth = Math.max(maxCroppedWidth, croppedFrame.width);
        maxCroppedHeight = Math.max(maxCroppedHeight, croppedFrame.height);

        console.log(
          `Knob frame ${i}: cropped to ${croppedFrame.width}×${croppedFrame.height}px`,
        );
      }

      // Second pass: create final sprite sheet with uniform frame size
      console.log(
        `Max knob dimensions: ${maxCroppedWidth}×${maxCroppedHeight}px`,
      );
      const knobSpriteSheet = document.createElement("canvas");
      knobSpriteSheet.width = maxCroppedWidth;
      knobSpriteSheet.height = maxCroppedHeight * frameCount;
      const knobSpriteCtx = knobSpriteSheet.getContext("2d");

      for (let i = 0; i < knobFrames.length; i++) {
        const frame = knobFrames[i];
        const yPos = i * maxCroppedHeight;

        // Center the frame horizontally and vertically within its slot
        const xOffset = Math.floor((maxCroppedWidth - frame.width) / 2);
        const yOffset = Math.floor((maxCroppedHeight - frame.height) / 2);

        knobSpriteCtx.drawImage(frame, xOffset, yPos + yOffset);
      }

      const knobMetadata = generateMetadata(
        "knob",
        "Generated from UI (cropped)",
        frameCount,
        maxCroppedWidth,
        maxCroppedHeight,
        "knob.png",
        knobStrokeColor,
      );
      zip.file("metadata_knob.txt", knobMetadata);
      const knobBlob = await new Promise((resolve) =>
        knobSpriteSheet.toBlob(resolve, "image/png"),
      );
      zip.file("knob.png", knobBlob);

      // --- 2. VERTICAL SLIDER WITH CROPPING ---
      status.textContent = "Rendering and cropping vertical slider frames...";

      const sliderFrames = [];
      let maxSliderWidth = 0;
      let maxSliderHeight = 0;

      const tempSliderCanvas = document.createElement("canvas");
      tempSliderCanvas.width = 200; // Large enough for slider
      tempSliderCanvas.height = 300;
      const tempSliderCtx = tempSliderCanvas.getContext("2d");

      for (let i = 0; i < frameCount; i++) {
        status.textContent = `Cropping slider frame ${i + 1}/${frameCount}...`;

        // Clear and render frame
        tempSliderCtx.clearRect(
          0,
          0,
          tempSliderCanvas.width,
          tempSliderCanvas.height,
        );

        // Use your existing drawVerticalSliderFrame function but with larger canvas
        await drawVerticalSliderFrameLarge(tempSliderCtx, i, frameCount);

        // Crop this frame
        const croppedSliderFrame = cropCanvas(tempSliderCanvas);
        sliderFrames.push(croppedSliderFrame);

        // Track maximum dimensions
        maxSliderWidth = Math.max(maxSliderWidth, croppedSliderFrame.width);
        maxSliderHeight = Math.max(maxSliderHeight, croppedSliderFrame.height);

        console.log(
          `Slider frame ${i}: cropped to ${croppedSliderFrame.width}×${croppedSliderFrame.height}px`,
        );
      }

      // Create final slider sprite sheet
      console.log(
        `Max slider dimensions: ${maxSliderWidth}×${maxSliderHeight}px`,
      );
      const sliderSpriteSheet = document.createElement("canvas");
      sliderSpriteSheet.width = maxSliderWidth;
      sliderSpriteSheet.height = maxSliderHeight * frameCount;
      const sliderSpriteCtx = sliderSpriteSheet.getContext("2d");

      for (let i = 0; i < sliderFrames.length; i++) {
        const frame = sliderFrames[i];
        const yPos = i * maxSliderHeight;

        // Center the frame within its slot
        const xOffset = Math.floor((maxSliderWidth - frame.width) / 2);
        const yOffset = Math.floor((maxSliderHeight - frame.height) / 2);

        sliderSpriteCtx.drawImage(frame, xOffset, yPos + yOffset);
      }

      const sliderMetadata = generateMetadata(
        "slider",
        "Generated from UI (cropped)",
        frameCount,
        maxSliderWidth,
        maxSliderHeight,
        "slider.png",
        handlerStrokeColor,
      );
      zip.file("metadata_slider.txt", sliderMetadata);
      const sliderBlob = await new Promise((resolve) =>
        sliderSpriteSheet.toBlob(resolve, "image/png"),
      );
      zip.file("slider.png", sliderBlob);

      // --- 3. BUTTON EXPORTS (unchanged) ---
      if (buttons.length > 0) {
        status.textContent = "Rendering individual button PNG files...";

        for (let i = 0; i < buttons.length; i++) {
          const button = buttons[i];
          const buttonName = button.text.toLowerCase().replace(/\s+/g, "-");

          status.textContent = `Rendering button "${button.text}" (${i + 1}/${buttons.length})...`;

          const fixedWidth = 320;
          const fixedHeight = 60;

          const offCanvas = document.createElement("canvas");
          offCanvas.width = fixedWidth;
          offCanvas.height = fixedHeight;
          const offCtx = offCanvas.getContext("2d");
          await drawButtonFrame(
            offCtx,
            button,
            false,
            0,
            fixedWidth,
            fixedHeight,
          );

          const offBlob = await new Promise((resolve) =>
            offCanvas.toBlob(resolve, "image/png"),
          );
          zip.file(`${buttonName}-off.png`, offBlob);

          const onCanvas = document.createElement("canvas");
          onCanvas.width = fixedWidth;
          onCanvas.height = fixedHeight;
          const onCtx = onCanvas.getContext("2d");
          await drawButtonFrame(
            onCtx,
            button,
            true,
            0,
            fixedWidth,
            fixedHeight,
          );

          const onBlob = await new Promise((resolve) =>
            onCanvas.toBlob(resolve, "image/png"),
          );
          zip.file(`${buttonName}-on.png`, onBlob);
        }

        const buttonMetadata = generateButtonMetadata(buttons);
        zip.file("metadata_button.txt", buttonMetadata);
      }

      // --- 4. GENERATE ZIP ---
      status.textContent = "Generating ZIP file...";
      const content = await zip.generateAsync({ type: "blob" });

      const now = new Date();
      const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const formattedTime = `${String(now.getHours()).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}-${String(now.getSeconds()).padStart(2, "0")}`;
      const zipFilename = `SpriteSheets-Cropped-${formattedDate}_${formattedTime}.zip`;

      if (typeof saveAs !== "undefined") {
        saveAs(content, zipFilename);
      } else {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(content);
        link.download = zipFilename;
        link.click();
      }

      status.textContent = `Export completed! Cropped sprite sheets saved as ${zipFilename}`;
      setTimeout(() => {
        status.textContent = "";
      }, 3000);
    } catch (error) {
      status.textContent = "Error during export: " + error.message;
      console.error(error);
      setTimeout(() => {
        status.textContent = "";
      }, 5000);
    } finally {
      animateBtn.disabled = false;
      exportBtn.disabled = false;
      resetBtn.disabled = false;
    }
  }

  // Helper function for drawing slider frames on larger canvas
  async function drawVerticalSliderFrameLarge(ctx, frameIndex, maxFrames) {
    const width = 200;
    const height = 300;

    // Clear with transparency
    ctx.clearRect(0, 0, width, height);

    // Center the slider elements
    const trackWidth = 10;
    const trackHeight = 160;
    const trackX = (width - trackWidth) / 2;
    const trackY = (height - trackHeight) / 2;
    const handleHeight = parseInt(handlerSize);
    let handleWidth;
    if (handlerShape === "circle" || handlerShape === "triangle") {
      handleWidth = handleHeight;
    } else {
      handleWidth = parseInt(handlerSize) * 2;
    }

    const trackColor =
      sliderFillType === "transparent" ? "transparent" : sliderFillColor;
    const handleColor = handlerFillColor;

    // Draw track
    switch (trackShape) {
      case "rectangle":
        ctx.fillStyle = trackColor;
        ctx.fillRect(trackX, trackY, trackWidth, trackHeight);
        break;
      case "rounded":
        ctx.fillStyle = trackColor;
        ctx.beginPath();
        ctx.roundRect(trackX, trackY, trackWidth, trackHeight, borderRadius);
        ctx.fill();
        break;
      case "stroke":
        ctx.strokeStyle = sliderFillColor;
        ctx.lineWidth = parseInt(sliderStrokeWidth);
        ctx.beginPath();
        ctx.moveTo(trackX + trackWidth / 2, trackY);
        ctx.lineTo(trackX + trackWidth / 2, trackY + trackHeight);
        ctx.stroke();
        break;
      case "singleLine":
        ctx.strokeStyle = sliderFillColor;
        ctx.lineWidth = parseInt(sliderStrokeWidth);
        ctx.beginPath();
        ctx.moveTo(trackX + trackWidth / 2, trackY);
        ctx.lineTo(trackX + trackWidth / 2, trackY + trackHeight);
        ctx.stroke();
        break;
    }

    // Calculate handle position
    const handleY =
      trackY +
      trackHeight -
      handleHeight -
      (frameIndex / (maxFrames - 1)) * (trackHeight - handleHeight);
    const handleX = trackX + (trackWidth - handleWidth) / 2;

    // Draw handle with shadow if enabled
    if (shadowToggle === "on") {
      const blur = parseInt(shadowBlur);
      const offset = parseInt(shadowOffset);
      ctx.shadowColor = shadowColor;
      ctx.shadowOffsetX = offset;
      ctx.shadowOffsetY = offset;
      ctx.shadowBlur = blur;
    }

    ctx.fillStyle = handleColor;

    switch (handlerShape) {
      case "rectangle":
        ctx.fillRect(handleX, handleY, handleWidth, handleHeight);
        if (handlerStrokeColor && handlerStrokeColor !== "#000000") {
          ctx.strokeStyle = handlerStrokeColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(handleX, handleY, handleWidth, handleHeight);
        }
        break;
      case "circle":
        ctx.beginPath();
        ctx.arc(
          handleX + handleWidth / 2,
          handleY + handleHeight / 2,
          handleHeight / 2,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        if (handlerStrokeColor && handlerStrokeColor !== "#000000") {
          ctx.strokeStyle = handlerStrokeColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        break;
      case "triangle":
        ctx.beginPath();
        ctx.moveTo(handleX + handleWidth / 2, handleY);
        ctx.lineTo(handleX + handleWidth, handleY + handleHeight);
        ctx.lineTo(handleX, handleY + handleHeight);
        ctx.closePath();
        ctx.fill();
        if (handlerStrokeColor && handlerStrokeColor !== "#000000") {
          ctx.strokeStyle = handlerStrokeColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        break;
    }

    // Reset shadow
    ctx.shadowColor = "transparent";
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 0;
  }

  // Helper function to generate a single frame for the vertical slider
  async function drawVerticalSliderFrame(ctx, frameIndex, maxFrames) {
    const width = 100;
    const height = 200;

    // Slider properties - match UI styling exactly
    const trackWidth = 10; // Total width including border (matches CSS width: 10px)
    const trackBorderWidth = 2; // Border/stroke width (matches CSS border: 2px)
    const trackHeight = 160; // Height of the visible track area
    const trackX = (width - trackWidth) / 2;
    const trackY = 20;
    const borderRadius = 5; // Matches CSS border-radius: 5px

    const handleHeight = parseInt(handlerSize);
    let handleWidth = parseInt(handlerSize) * 2;
    if (handlerShape === "circle" || handlerShape === "triangle") {
      handleWidth = handleHeight;
    }

    // Use colors from the UI - match the updated UI styling
    const trackColor =
      sliderFillType === "transparent" ? "transparent" : sliderFillColor;
    const handleColor = handlerFillColor;
    const handleStrokeColor = handlerStrokeColor;
    const labelColor = fontColor;

    // Clear background with transparency
    ctx.clearRect(0, 0, width, height);

    // Draw track based on track shape
    switch (trackShape) {
      case "rectangle":
        // Draw filled rectangle
        ctx.fillStyle = trackColor;
        ctx.fillRect(trackX, trackY, trackWidth, trackHeight);
        break;
      case "rounded":
        // Draw filled rounded rectangle
        ctx.fillStyle = trackColor;
        ctx.beginPath();
        ctx.moveTo(trackX + borderRadius, trackY);
        ctx.lineTo(trackX + trackWidth - borderRadius, trackY);
        ctx.quadraticCurveTo(
          trackX + trackWidth,
          trackY,
          trackX + trackWidth,
          trackY + borderRadius,
        );
        ctx.lineTo(trackX + trackWidth, trackY + trackHeight - borderRadius);
        ctx.quadraticCurveTo(
          trackX + trackWidth,
          trackY + trackHeight,
          trackX + trackWidth - borderRadius,
          trackY + trackHeight,
        );
        ctx.lineTo(trackX + borderRadius, trackY + trackHeight);
        ctx.quadraticCurveTo(
          trackX,
          trackY + trackHeight,
          trackX,
          trackY + trackHeight - borderRadius,
        );
        ctx.lineTo(trackX, trackY + borderRadius);
        ctx.quadraticCurveTo(trackX, trackY, trackX + borderRadius, trackY);
        ctx.closePath();
        ctx.fill();
        break;
        // Draw progress fill if enabled
        if (progressFill) {
          const progressHeight = (frameIndex / (maxFrames - 1)) * trackHeight;
          ctx.fillStyle = sliderFillColor;
          ctx.beginPath();
          ctx.moveTo(trackX + borderRadius, trackY + trackHeight);
          ctx.lineTo(trackX + trackWidth - borderRadius, trackY + trackHeight);
          ctx.quadraticCurveTo(
            trackX + trackWidth,
            trackY + trackHeight,
            trackX + trackWidth,
            trackY + trackHeight - borderRadius,
          );
          ctx.lineTo(
            trackX + trackWidth,
            trackY + trackHeight - progressHeight + borderRadius,
          );
          ctx.quadraticCurveTo(
            trackX + trackWidth,
            trackY + trackHeight - progressHeight,
            trackX + trackWidth - borderRadius,
            trackY + trackHeight - progressHeight,
          );
          ctx.lineTo(
            trackX + borderRadius,
            trackY + trackHeight - progressHeight,
          );
          ctx.quadraticCurveTo(
            trackX,
            trackY + trackHeight - progressHeight,
            trackX,
            trackY + trackHeight - progressHeight + borderRadius,
          );
          ctx.lineTo(trackX, trackY + trackHeight - borderRadius);
          ctx.quadraticCurveTo(
            trackX,
            trackY + trackHeight,
            trackX + borderRadius,
            trackY + trackHeight,
          );
          ctx.closePath();
          ctx.fill();
        }
      case "stroke":
        // Draw line/stroke only (rectangle border)
        ctx.strokeStyle = sliderFillColor;
        ctx.lineWidth = parseInt(sliderStrokeWidth);
        ctx.beginPath();
        ctx.moveTo(trackX + trackWidth / 2, trackY);
        ctx.lineTo(trackX + trackWidth / 2, trackY + trackHeight);
        ctx.stroke();
        break;
      case "singleLine":
        // Draw single centered line with custom width
        ctx.strokeStyle = sliderFillColor;
        ctx.lineWidth = parseInt(sliderStrokeWidth);
        ctx.beginPath();
        ctx.moveTo(trackX + trackWidth / 2, trackY);
        ctx.lineTo(trackX + trackWidth / 2, trackY + trackHeight);
        ctx.stroke();
        break;
    }

    // Calculate handle position
    const handleY =
      trackY +
      trackHeight -
      handleHeight -
      (frameIndex / (maxFrames - 1)) * (trackHeight - handleHeight);

    // Calculate handle X position to center it on the track
    const handleX = trackX + (trackWidth - handleWidth) / 2;

    // Draw handle with appropriate shape
    ctx.fillStyle = handleColor;

    // Apply shadow if enabled
    if (shadowToggle === "on") {
      const blur = parseInt(shadowBlur);
      const offset = parseInt(shadowOffset);
      ctx.shadowColor = shadowColor;
      ctx.shadowOffsetX = offset;
      ctx.shadowOffsetY = offset;
      ctx.shadowBlur = blur;
    }

    switch (handlerShape) {
      case "rectangle":
        ctx.fillRect(handleX, handleY, handleWidth, handleHeight);
        // Apply stroke if specified
        if (handleStrokeColor && handleStrokeColor !== "#000000") {
          ctx.strokeStyle = handleStrokeColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(handleX, handleY, handleWidth, handleHeight);
        }
        break;
      case "circle":
        ctx.beginPath();
        ctx.arc(
          handleX + handleWidth / 2,
          handleY + handleHeight / 2,
          handleHeight / 2,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        // Apply stroke if specified
        if (handleStrokeColor && handleStrokeColor !== "#000000") {
          ctx.strokeStyle = handleStrokeColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        break;
      case "triangle":
        ctx.beginPath();
        ctx.moveTo(handleX + handleWidth / 2, handleY);
        ctx.lineTo(handleX + handleWidth, handleY + handleHeight);
        ctx.lineTo(handleX, handleY + handleHeight);
        ctx.closePath();
        ctx.fill();
        // Apply stroke if specified
        if (handleStrokeColor && handleStrokeColor !== "#000000") {
          ctx.strokeStyle = handleStrokeColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        break;
    }

    // Reset shadow for other elements
    ctx.shadowColor = "transparent";
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 0;
  }

  // Updated drawIndicatorOnCanvas to use knobRadius for marker placement
  function drawIndicatorOnCanvas(
    ctx,
    shape,
    strokeColor,
    fillColor,
    size,
    knobRadius = 90,
  ) {
    ctx.save();
    const markerDistance = knobRadius - size; // Place marker inside knob edge

    if (shape === "line") {
      ctx.fillStyle = strokeColor;
      ctx.fillRect(-size / 5, -markerDistance, size / 2.5, size * 1.5);
    } else if (shape === "circle") {
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.arc(0, -markerDistance, size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "triangle") {
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.moveTo(0, -markerDistance - size / 2);
      ctx.lineTo(size / 2, -markerDistance + size / 2);
      ctx.lineTo(-size / 2, -markerDistance + size / 2);
      ctx.closePath();
      ctx.fill();
    } else if (shape === "arrow") {
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.moveTo(0, -markerDistance - size / 2);
      ctx.lineTo(size / 2, -markerDistance + size / 2);
      ctx.lineTo(-size / 2, -markerDistance + size / 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = fillColor;
      ctx.beginPath();
      ctx.moveTo(0, -markerDistance);
      ctx.lineTo(size / 4, -markerDistance + size / 2);
      ctx.lineTo(-size / 4, -markerDistance + size / 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  // Button drawing function
  async function drawButtonFrame(
    ctx,
    button,
    isOn,
    frameIndex,
    frameWidth,
    frameHeight,
  ) {
    // Clear canvas with transparency
    ctx.clearRect(0, 0, frameWidth, frameHeight);

    // Calculate positions for fixed 320x60 canvas
    const centerY = frameHeight / 2;

    // Calculate button position (centered vertically, left-aligned with padding)
    const buttonPadding = 20;
    const buttonCenterX = button.size / 2 + buttonPadding;

    // Save context state
    ctx.save();
    ctx.translate(buttonCenterX, centerY);

    // Draw button shape only (no text inside)
    if (button.shape === "circle") {
      // Draw circle
      ctx.beginPath();
      ctx.arc(0, 0, button.size / 2, 0, Math.PI * 2);

      if (isOn) {
        // On state: filled with font color
        ctx.fillStyle = button.fontColor;
        ctx.fill();
      } else {
        // Off state: stroke only
        ctx.strokeStyle = button.strokeColor;
        ctx.lineWidth = button.strokeWidth;
        ctx.stroke();
      }
    } else if (button.shape === "rectangle") {
      // Draw rectangle
      const rectX = -button.size / 2;
      const rectY = -button.size / 2;

      if (isOn) {
        // On state: filled with font color
        ctx.fillStyle = button.fontColor;
        ctx.fillRect(rectX, rectY, button.size, button.size);
      } else {
        // Off state: stroke only
        ctx.strokeStyle = button.strokeColor;
        ctx.lineWidth = button.strokeWidth;
        ctx.strokeRect(rectX, rectY, button.size, button.size);
      }

      // Apply corner radius for rectangles
      if (button.cornerRadius > 0) {
        ctx.globalCompositeOperation = "destination-in";
        ctx.beginPath();
        ctx.roundRect(
          rectX,
          rectY,
          button.size,
          button.size,
          button.cornerRadius,
        );
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      }
    }

    ctx.restore();

    // Draw text to the right of the button with 4px spacing, horizontally aligned with icon center
    ctx.save();

    // Calculate text position (4px spacing from button)
    const buttonRightEdge = buttonCenterX + button.size / 2;
    const textX = buttonRightEdge + 4; // 4px spacing

    // Calculate text Y position to align horizontally with icon center
    const textY = centerY;

    // Set font and measure text
    ctx.font = `bold ${button.fontSize}px Arial, sans-serif`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle"; // This ensures vertical centering
    ctx.fillStyle = isOn ? button.fontColor : button.strokeColor;
    ctx.fillText(button.text, textX, textY);
    ctx.restore();
  }

  function generateButtonMetadata(buttons) {
    const now = new Date();
    const buttonList = buttons.map((button) => button.text).join(", ");

    return `Button Export Metadata

Created: ${now.toISOString()}
Source: Generated from UI
Button Count: ${buttons.length}
Buttons: ${buttonList}
Canvas Size: 320×60px (fixed for all buttons)
File Format: Individual PNG files

File Naming Convention:
- Each button generates two files: buttonname-off.png and buttonname-on.png
- Button names are sanitized (spaces replaced with hyphens, lowercase)
- Example: "Reverb" button → reverb-off.png and reverb-on.png

Layout Details:
- Fixed 320×60 pixel canvas for all buttons
- Button icon and text aligned to the left side
- 4px spacing between icon and text
- Text horizontally aligned with icon center
- Both elements vertically centered within 60px height
- Transparent backgrounds

Usage for Decent Sampler:
- Use individual PNG files for each button state
- Off state: buttonname-off.png
- On state: buttonname-on.png
- Each file is a standalone 320×60px PNG with transparency

Technical Notes:
- PNG format with alpha channel (transparent background)
- Consistent dimensions across all button exports
- Left-aligned layout for visual consistency

Generated Files:
${buttons
  .map((button) => {
    const buttonName = button.text.toLowerCase().replace(/\s+/g, "-");
    return `- ${buttonName}-off.png (Off state)
- ${buttonName}-on.png (On state)`;
  })
  .join("\n")}

Total Files: ${buttons.length * 2} PNG files`;
  }

  function generateButtonMetadataOld(
    buttonName,
    sourceDir,
    frames,
    frameWidth,
    frameHeight,
    outputFilename,
    color,
  ) {
    const outputWidth = frameWidth;
    const outputHeight = frames * frameHeight;
    const colorHex = color.replace("#", "").toUpperCase();
    return `Sprite Sheet Metadata for Button: ${buttonName}

Created: ${new Date().toISOString()}
Source: ${sourceDir}
Frame Count: ${frames}
Frame Dimensions: ${frameWidth}×${frameHeight}px
Sprite Sheet Dimensions: ${outputWidth}×${outputHeight}px
Layout: Vertical film strip (top to bottom)
Frame Order: 0 = Off, 1 = On

Usage:
- Frame 0 = Off state
- Frame 1 = On state
- Extract frames by cropping ${frameHeight}px vertically.

Technical Notes:
- Transparent background
- PNG format with alpha channel

File: ${outputFilename}
Size: ${outputWidth}×${outputHeight}px
Format: PNG with transparency
`;
  }

  function generateMetadata(
    name,
    sourceDir,
    frames,
    frameWidth,
    frameHeight,
    outputFilename,
    color,
  ) {
    const outputWidth = frameWidth;
    const outputHeight = frames * frameHeight;
    const colorHex = color.replace("#", "").toUpperCase();
    return `Sprite Sheet Metadata for ${name}
=====================================

Created: ${new Date().toISOString()}
Source: ${sourceDir}
Frame Count: ${frames}
Frame Dimensions: ${frameWidth}×${frameHeight}px
Sprite Sheet Dimensions: ${outputWidth}×${outputHeight}px
Layout: Vertical film strip (top to bottom)
Frame Order: 0 to ${frames - 1}

Usage:
- Each frame represents a single state of the control.
- Frame 0 = minimum value
- Frame ${frames - 1} = maximum value
- Extract frames by cropping ${frameHeight}px vertically.

Technical Notes:
- Transparent background
- PNG format with alpha channel

File: ${outputFilename}
Size: ${outputWidth}×${outputHeight}px
Format: PNG with transparency
Text: textColor="${colorHex}"
`;
  }

  function resetToDefaults() {
    localStorage.clear();
    fillType = defaults.fillType;
    fillColor = defaults.fillColor;
    fillColor2 = defaults.fillColor2;
    knobStrokeColor = defaults.knobStrokeColor;
    knobStrokeWidth = defaults.knobStrokeWidth;
    strokeColor = defaults.strokeColor;
    fontColor = defaults.fontColor;
    currentFont = defaults.currentFont;
    fontSize = defaults.fontSize;
    fontWeight = defaults.fontWeight;
    showVolumeNumber = defaults.showVolumeNumber;
    indicatorShape = defaults.indicatorShape;
    indicatorSize = defaults.indicatorSize;
    backgroundColor = defaults.backgroundColor;
    shadowToggle = defaults.shadowToggle;
    shadowColor = defaults.shadowColor;
    shadowBlur = defaults.shadowBlur;
    shadowOffset = defaults.shadowOffset;

    // Reset slider design settings to defaults
    sliderFillType = "flat";
    sliderFillColor = "#333333";
    handlerFillColor = "#333333";
    handlerStrokeColor = "#555555";
    handlerShape = "rectangle";
    trackShape = "rounded";
    handlerSize = defaults.handlerSize;

    fillTypeSelector.value = fillType;
    fillColorInput.value = fillColor;
    fillColor2Input.value = fillColor2;
    knobStrokeColorInput.value = knobStrokeColor;
    knobStrokeWidthInput.value = knobStrokeWidth;
    strokeColorInput.value = strokeColor;
    fontColorInput.value = fontColor;
    fontSelector.value = currentFont;
    fontSizeInput.value = fontSize;
    fontWeightSelector.value = fontWeight;
    showVolumeNumberInput.checked = showVolumeNumber;
    indicatorShapeSelector.value = indicatorShape;
    indicatorSizeInput.value = indicatorSize;
    backgroundColorInput.value = backgroundColor;
    shadowToggleSelector.value = shadowToggle;
    shadowColorInput.value = shadowColor;
    shadowBlurInput.value = shadowBlur;
    shadowOffsetInput.value = shadowOffset;

    // Set slider design values
    sliderFillTypeSelector.value = sliderFillType;
    sliderFillColorInput.value = sliderFillColor;
    handlerFillColorInput.value = handlerFillColor;
    handlerStrokeColorInput.value = handlerStrokeColor;
    handlerShapeSelector.value = handlerShape;
    trackShapeSelector.value = trackShape;
    handlerSizeInput.value = handlerSize;

    document.body.style.backgroundColor = backgroundColor;

    // Show/hide gradient color input
    if (fillType === "gradient") {
      fillColor2Group.style.display = "block";
    } else {
      fillColor2Group.style.display = "none";
    }

    // Show/hide shadow controls
    if (shadowToggle === "on") {
      shadowColorGroup.style.display = "block";
      shadowBlurGroup.style.display = "block";
      shadowOffsetGroup.style.display = "block";
    } else {
      shadowColorGroup.style.display = "none";
      shadowBlurGroup.style.display = "none";
      shadowOffsetGroup.style.display = "none";
    }

    updateKnobStyle();
    drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
    updateSliderAppearance();
  }

  // Template Library Functions
  function saveTemplate() {
    const templateName = templateNameInput.value.trim();
    if (!templateName) {
      alert("Please enter a template name.");
      return;
    }

    const templateSettings = {
      fillType,
      fillColor,
      fillColor2,
      knobStrokeColor,
      knobStrokeWidth,
      strokeColor,
      fontColor,
      currentFont,
      fontSize,
      fontWeight,
      showVolumeNumber,
      indicatorShape,
      indicatorSize,
      backgroundColor,
      shadowToggle,
      shadowColor,
      shadowBlur,
      shadowOffset,
      sliderFillType,
      sliderFillColor,
      handlerFillColor,
      handlerStrokeColor,
      handlerShape,
      handlerSize,
      trackShape,
      progressFill,
      sliderStrokeWidth,
    };

    localStorage.setItem(
      `template_${templateName}`,
      JSON.stringify(templateSettings),
    );
    loadTemplates();
    status.textContent = `Template "${templateName}" saved.`;
    setTimeout(() => {
      status.textContent = "";
    }, 3000);
  }

  function loadTemplates() {
    templateSelector.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith("template_")) {
        const templateName = key.substring(9);
        const option = document.createElement("option");
        option.value = templateName;
        option.textContent = templateName;
        templateSelector.appendChild(option);
      }
    }
  }

  function loadSelectedTemplate() {
    const templateName = templateSelector.value;
    if (!templateName) {
      alert("Please select a template to load.");
      return;
    }

    const templateSettings = JSON.parse(
      localStorage.getItem(`template_${templateName}`),
    );

    // Apply settings
    fillType = templateSettings.fillType;
    fillColor = templateSettings.fillColor;
    fillColor2 = templateSettings.fillColor2;
    knobStrokeColor = templateSettings.knobStrokeColor;
    knobStrokeWidth = templateSettings.knobStrokeWidth;
    strokeColor = templateSettings.strokeColor;
    fontColor = templateSettings.fontColor;
    currentFont = templateSettings.currentFont;
    fontSize = templateSettings.fontSize;
    fontWeight = templateSettings.fontWeight;
    showVolumeNumber = templateSettings.showVolumeNumber;
    indicatorShape = templateSettings.indicatorShape;
    indicatorSize = templateSettings.indicatorSize;
    backgroundColor = templateSettings.backgroundColor;
    shadowToggle = templateSettings.shadowToggle;
    shadowColor = templateSettings.shadowColor;
    shadowBlur = templateSettings.shadowBlur;
    shadowOffset = templateSettings.shadowOffset;
    sliderFillType = templateSettings.sliderFillType;
    sliderFillColor = templateSettings.sliderFillColor;
    handlerFillColor = templateSettings.handlerFillColor;
    handlerStrokeColor = templateSettings.handlerStrokeColor;
    handlerShape = templateSettings.handlerShape;
    handlerSize = templateSettings.handlerSize;
    trackShape = templateSettings.trackShape;
    progressFill = templateSettings.progressFill;
    sliderStrokeWidth = templateSettings.sliderStrokeWidth;

    // Update UI
    fillTypeSelector.value = fillType;
    fillColorInput.value = fillColor;
    fillColor2Input.value = fillColor2;
    knobStrokeColorInput.value = knobStrokeColor;
    knobStrokeWidthInput.value = knobStrokeWidth;
    strokeColorInput.value = strokeColor;
    fontColorInput.value = fontColor;
    fontSelector.value = currentFont;
    fontSizeInput.value = fontSize;
    fontWeightSelector.value = fontWeight;
    showVolumeNumberInput.checked = showVolumeNumber;
    indicatorShapeSelector.value = indicatorShape;
    indicatorSizeInput.value = indicatorSize;
    backgroundColorInput.value = backgroundColor;
    shadowToggleSelector.value = shadowToggle;
    shadowColorInput.value = shadowColor;
    shadowBlurInput.value = shadowBlur;
    shadowOffsetInput.value = shadowOffset;
    sliderFillTypeSelector.value = sliderFillType;
    sliderFillColorInput.value = sliderFillColor;
    handlerFillColorInput.value = handlerFillColor;
    handlerStrokeColorInput.value = handlerStrokeColor;
    handlerShapeSelector.value = handlerShape;
    handlerSizeInput.value = handlerSize;
    trackShapeSelector.value = trackShape;
    progressFillCheckbox.checked = progressFill;
    sliderStrokeWidthInput.value = sliderStrokeWidth;

    // Update display
    updateKnobStyle();
    drawIndicator(rotatingPart, indicatorShape, strokeColor, indicatorSize);
    updateSliderAppearance();
    document.body.style.backgroundColor = backgroundColor;

    if (fillType === "gradient") {
      fillColor2Group.style.display = "block";
    } else {
      fillColor2Group.style.display = "none";
    }

    if (shadowToggle === "on") {
      shadowColorGroup.style.display = "block";
      shadowBlurGroup.style.display = "block";
      shadowOffsetGroup.style.display = "block";
    } else {
      shadowColorGroup.style.display = "none";
      shadowBlurGroup.style.display = "none";
      shadowOffsetGroup.style.display = "none";
    }

    status.textContent = `Template "${templateName}" loaded.`;
    setTimeout(() => {
      status.textContent = "";
    }, 3000);
  }

  function deleteSelectedTemplate() {
    const templateName = templateSelector.value;
    if (!templateName) {
      alert("Please select a template to delete.");
      return;
    }

    if (
      confirm(`Are you sure you want to delete the template "${templateName}"?`)
    ) {
      localStorage.removeItem(`template_${templateName}`);
      loadTemplates();
      status.textContent = `Template "${templateName}" deleted.`;
      setTimeout(() => {
        status.textContent = "";
      }, 3000);
    }
  }

  saveTemplateBtn.addEventListener("click", saveTemplate);
  loadTemplateBtn.addEventListener("click", loadSelectedTemplate);
  deleteTemplateBtn.addEventListener("click", deleteSelectedTemplate);
});
