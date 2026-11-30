import Button from "../../components/common/button/Button";
import {
  AArrowDown,
  AArrowUp,
  ChevronLeft,
  Copy,
  Menu,
  Redo,
  Trash,
  Undo,
} from "lucide-react";
import styles from "./TopToolbar.module.css";
import PropTypes from "prop-types";
import { useMemo } from "react";

const historyButtons = [
  {
    icon: <Undo size={17} />,
    title: "Undo",
    action: "undo",
  },
  {
    icon: <Redo size={17} />,
    title: "Redo",
    action: "redo",
  },
];

const objectButtons = [
  {
    icon: <Copy size={17} />,
    title: "Duplicate (Ctrl+D)",
    action: "duplicate",
  },
  {
    icon: <Trash size={17} />,
    title: "Delete (Del)",
    action: "delete",
  },
  {
    icon: <AArrowUp size={17} />,
    title: "Bring to Front",
    action: "front",
  },
  {
    icon: <AArrowDown size={17} />,
    title: "Send to Back",
    action: "back",
  },
];

export default function TopToolbar({
  sidebarOpen,
  setSidebarOpen,
  duplicateSelected,
  deleteSelected,
  bringToFront,
  sendToBack,
  undo,
  redo,
  resetCanvas,
  currentColor,
  handleChangeColor,
  handleUploadClick,
  handleExport,
  exportType,
  setExportType,
  isGuest,
}) {
  const handleButtonClick = (action) => {
    const actions = {
      toggle: () => {
        setSidebarOpen((prev) => !prev);
        setTimeout(() => window.dispatchEvent(new Event("resize")), 400);
      },
      duplicate: duplicateSelected,
      delete: deleteSelected,
      front: bringToFront,
      back: sendToBack,
      undo: undo,
      redo: redo,
    };
    actions[action]?.();
  };

  const toggleIcon = useMemo(
    () => (sidebarOpen ? <ChevronLeft size={18} /> : <Menu size={18} />),
    [sidebarOpen]
  );

  return (
    <header className={styles.topToolbar}>
      <div className={styles.toolbarLeft}>
        <Button
          onClick={() => handleButtonClick("toggle")}
          title="Toggle sidebar"
          aria-expanded={sidebarOpen}
          variant="secondary"
          className={styles.iconBtn}
        >
          {toggleIcon}
        </Button>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.toolGroup} role="group" aria-label="History">
          {historyButtons.map((btn) => (
            <Button
              key={btn.action}
              onClick={() => handleButtonClick(btn.action)}
              title={btn.title}
              variant="secondary"
              className={styles.iconBtn}
            >
              {btn.icon}
            </Button>
          ))}
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div
          className={styles.toolGroup}
          role="group"
          aria-label="Object actions"
        >
          {objectButtons.map((btn) => (
            <Button
              key={btn.action}
              onClick={() => handleButtonClick(btn.action)}
              title={btn.title}
              variant="secondary"
              className={styles.iconBtn}
            >
              {btn.icon}
            </Button>
          ))}
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.toolGroup}>
          <label className={styles.colorWrapper}>
            <input
              type="color"
              value={currentColor}
              onChange={handleChangeColor}
              className={styles.colorPicker}
              title="Color"
            />
          </label>

          <Button
            onClick={resetCanvas}
            title="Reset Canvas"
            variant="secondary"
            className={styles.resetBtn}
          >
            <span>RESET</span>
          </Button>
        </div>
      </div>

      <div className={styles.toolbarRight}>
        <div className={styles.exportGroup}>
          <select
            className={styles.exportSelect}
            value={exportType}
            onChange={(e) => setExportType(e.target.value)}
            aria-label="Export format"
          >
            <option value="png">PNG</option>
            <option value="svg">SVG</option>
            <option value="json">JSON</option>
          </select>

          <Button
            onClick={handleExport}
            title="Export"
            className={styles.primaryBtn}
            disabled={isGuest}
            variant="primary"
          >
            EXPORT
          </Button>
        </div>

        <Button
          onClick={handleUploadClick}
          title="Upload"
          className={styles.primaryBtn}
          disabled={isGuest}
          variant="primary"
        >
          Upload
        </Button>
      </div>
    </header>
  );
}

TopToolbar.propTypes = {
  sidebarOpen: PropTypes.bool.isRequired,
  setSidebarOpen: PropTypes.func.isRequired,
  duplicateSelected: PropTypes.func.isRequired,
  deleteSelected: PropTypes.func.isRequired,
  bringToFront: PropTypes.func.isRequired,
  sendToBack: PropTypes.func.isRequired,
  undo: PropTypes.func.isRequired,
  redo: PropTypes.func.isRequired,
  resetCanvas: PropTypes.func.isRequired,
  currentColor: PropTypes.string.isRequired,
  handleChangeColor: PropTypes.func.isRequired,
  handleUploadClick: PropTypes.func.isRequired,
  handleExport: PropTypes.func.isRequired,
  exportType: PropTypes.string.isRequired,
  setExportType: PropTypes.func.isRequired,
  isGuest: PropTypes.bool.isRequired,
};
