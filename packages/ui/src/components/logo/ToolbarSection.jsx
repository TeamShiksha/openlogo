import {
  ChevronDown,
  Type,
  Pencil,
  ArrowUpFromLine,
  Minus,
  ArrowRight,
  Bold,
  Italic,
  Underline,
  Square as SquareIcon,
  Circle as CircleIcon,
  Triangle as TriangleIcon,
} from "lucide-react";
import Button from "../../components/common/button/Button";
import styles from "./ToolbarSection.module.css";
import PropTypes from "prop-types";

const TextSection = ({ config, handlers, activeTool }) => (
  <details open className={styles.sidebarSection}>
    <summary className={styles.sidebarHeading}>
      <span>Text</span>
      <ChevronDown className={styles.chevronIcon} />
    </summary>
    <div className={styles.sectionContent}>
      <Button
        variant="secondary"
        onClick={handlers.addText}
        title="Add Text"
        className={`${styles.actionBtn} ${activeTool === "text" ? styles.active : ""}`}
      >
        <Type size={16} />
        <span>Add Text</span>
      </Button>
      <div className={styles.selectRow}>
        <select
          className={styles.select}
          value={config.font}
          onChange={handlers.changeFont}
          aria-label="Font family"
        >
          {[
            "Arial",
            "Helvetica",
            "Times New Roman",
            "Courier New",
            "Georgia",
            "Verdana",
          ].map((font) => (
            <option key={font} value={font}>
              {font}
            </option>
          ))}
        </select>
        <select
          className={`${styles.select} ${styles.sizeSelect}`}
          value={config.fontSize}
          onChange={handlers.changeSize}
          aria-label="Font size"
        >
          {[8, 12, 16, 24, 32, 40, 48, 64].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.btnGroup}>
        <Button
          variant="secondary"
          className={config.bold ? styles.active : ""}
          onClick={() => handlers.toggleStyle("bold")}
          title="Bold"
        >
          <Bold size={15} />
        </Button>
        <Button
          variant="secondary"
          className={config.italic ? styles.active : ""}
          onClick={() => handlers.toggleStyle("italic")}
          title="Italic"
        >
          <Italic size={15} />
        </Button>
        <Button
          variant="secondary"
          className={config.underline ? styles.active : ""}
          onClick={() => handlers.toggleStyle("underline")}
          title="Underline"
        >
          <Underline size={15} />
        </Button>
      </div>
    </div>
  </details>
);

TextSection.propTypes = {
  config: PropTypes.shape({
    font: PropTypes.string.isRequired,
    fontSize: PropTypes.number.isRequired,
    bold: PropTypes.bool.isRequired,
    italic: PropTypes.bool.isRequired,
    underline: PropTypes.bool.isRequired,
  }).isRequired,
  handlers: PropTypes.shape({
    addText: PropTypes.func.isRequired,
    changeFont: PropTypes.func.isRequired,
    changeSize: PropTypes.func.isRequired,
    toggleStyle: PropTypes.func.isRequired,
  }).isRequired,
  activeTool: PropTypes.string,
};

const ShapeSection = ({ config, handlers }) => (
  <details open className={styles.sidebarSection}>
    <summary className={styles.sidebarHeading}>
      <span>Shapes</span>
      <ChevronDown className={styles.chevronIcon} />
    </summary>
    <div className={styles.sectionContent}>
      <div className={styles.btnGroup}>
        <Button
          variant="secondary"
          className={config.isFilled ? styles.active : ""}
          onClick={() => handlers.setFilled(true)}
          title="Fill"
        >
          Fill
        </Button>
        <Button
          variant="secondary"
          className={!config.isFilled ? styles.active : ""}
          onClick={() => handlers.setFilled(false)}
          title="Outline"
        >
          Outline
        </Button>
      </div>
      <div className={styles.shapeGrid}>
        {[
          {
            type: "rectangle",
            icon: <SquareIcon size={17} />,
            title: "Rectangle",
          },
          { type: "circle", icon: <CircleIcon size={17} />, title: "Circle" },
          {
            type: "triangle",
            icon: <TriangleIcon size={17} />,
            title: "Triangle",
          },
          { type: "line", icon: <Minus size={17} />, title: "Line" },
          { type: "arrow", icon: <ArrowRight size={17} />, title: "Arrow" },
        ].map((shape) => (
          <Button
            key={shape.type}
            variant="secondary"
            onClick={() => handlers.addShape(shape.type)}
            title={shape.title}
          >
            {shape.icon}
          </Button>
        ))}
      </div>
    </div>
  </details>
);

ShapeSection.propTypes = {
  config: PropTypes.shape({
    isFilled: PropTypes.bool.isRequired,
  }).isRequired,
  handlers: PropTypes.shape({
    setFilled: PropTypes.func.isRequired,
    addShape: PropTypes.func.isRequired,
  }).isRequired,
};

const DrawSection = ({ config, handlers }) => (
  <details open className={styles.sidebarSection}>
    <summary className={styles.sidebarHeading}>
      <span>Draw</span>
      <ChevronDown className={styles.chevronIcon} />
    </summary>
    <div className={styles.sectionContent}>
      <Button
        variant="secondary"
        className={`${styles.actionBtn} ${config.isDrawing ? styles.active : ""}`}
        onClick={handlers.toggleDrawing}
        title="Pen Tool"
      >
        <Pencil size={16} />
        <span>Pen Tool</span>
      </Button>
      <div className={styles.sliderWrapper}>
        <div className={styles.sliderHeader}>
          <label className={styles.sliderLabel} htmlFor="brush-size-range">
            Brush Size
          </label>
          <span className={styles.sliderValue}>{config.brushSize}px</span>
        </div>
        <input
          id="brush-size-range"
          type="range"
          min="1"
          max="50"
          value={config.brushSize}
          onChange={(e) => handlers.setBrushSize(parseInt(e.target.value, 10))}
          className={styles.rangeInput}
        />
      </div>
    </div>
  </details>
);

DrawSection.propTypes = {
  config: PropTypes.shape({
    isDrawing: PropTypes.bool.isRequired,
    brushSize: PropTypes.number.isRequired,
  }).isRequired,
  handlers: PropTypes.shape({
    toggleDrawing: PropTypes.func.isRequired,
    setBrushSize: PropTypes.func.isRequired,
  }).isRequired,
  activeTool: PropTypes.string,
};

// Update main component to accept activeTool prop
export default function ToolbarSection({
  sidebarOpen,
  config,
  handlers,
  activeTool,
}) {
  return (
    <aside
      className={`${styles.sidebar} ${sidebarOpen ? styles.open : styles.closed}`}
    >
      <TextSection
        config={config.text}
        handlers={handlers.text}
        activeTool={activeTool}
      />
      <ShapeSection config={config.shapes} handlers={handlers.shapes} />
      <DrawSection
        config={config.drawing}
        handlers={handlers.drawing}
        activeTool={activeTool}
      />
      <details open className={styles.sidebarSection}>
        <summary className={styles.sidebarHeading}>
          <span>Media</span>
          <ChevronDown className={styles.chevronIcon} />
        </summary>
        <div className={styles.sectionContent}>
          <Button
            variant="primary"
            className={`${styles.actionBtn} ${styles.primaryBtn}`}
            onClick={handlers.triggerImageUpload}
            title="Import Image"
          >
            <ArrowUpFromLine size={16} />
            <span>Import Image</span>
          </Button>
        </div>
      </details>
    </aside>
  );
}

ToolbarSection.propTypes = {
  sidebarOpen: PropTypes.bool.isRequired,
  config: PropTypes.shape({
    text: PropTypes.shape({
      font: PropTypes.string.isRequired,
      fontSize: PropTypes.number.isRequired,
      bold: PropTypes.bool.isRequired,
      italic: PropTypes.bool.isRequired,
      underline: PropTypes.bool.isRequired,
    }).isRequired,
    shapes: PropTypes.shape({
      isFilled: PropTypes.bool.isRequired,
    }).isRequired,
    drawing: PropTypes.shape({
      isDrawing: PropTypes.bool.isRequired,
      brushSize: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
  handlers: PropTypes.shape({
    text: PropTypes.shape({
      addText: PropTypes.func.isRequired,
      changeFont: PropTypes.func.isRequired,
      changeSize: PropTypes.func.isRequired,
      toggleStyle: PropTypes.func.isRequired,
    }).isRequired,
    shapes: PropTypes.shape({
      setFilled: PropTypes.func.isRequired,
      addShape: PropTypes.func.isRequired,
    }).isRequired,
    drawing: PropTypes.shape({
      toggleDrawing: PropTypes.func.isRequired,
      setBrushSize: PropTypes.func.isRequired,
    }).isRequired,
    triggerImageUpload: PropTypes.func.isRequired,
  }).isRequired,
  activeTool: PropTypes.string,
};
