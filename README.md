# RTQI_IIITS — Real-Time Quality Inspection (Pothole Detection & Road Quality Index)

End-to-end hardware and software platform for real-time road pothole detection, geo-tagging, evidence capture, and road quality analytics.

## Approved Platform Decision (December 2026)

| Role | Platform | Status |
| :--- | :--- | :--- |
| **Primary Product Platform** | **Raspberry Pi 5 (8 GB, headless)** + 2-layer **`RPi5_HAT` (`Rev1_2Layer`)** | **Active** — recommended for POC, field pilot, and v1.0 deployment |
| **Optional FPS Upgrade** | Raspberry Pi 5 (8 GB) + **Hailo-8L AI HAT+** | Planned option if highway speeds (>60 km/h) or 30+ FPS are required |
| **High-End Future SKU** | **NVIDIA Jetson Orin Nano Super (8 GB)** | Future option for multi-camera / segmentation / heavy edge AI |
| **Legacy Hardware** | NVIDIA Jetson Nano B01 (4 GB) + 4-layer **`Jetson_HAT` (`Rev2_Prod`)** | **Legacy / Reference only** (EOL hardware; JetPack 4.6 / Ubuntu 18.04 / Python 3.6–3.8 incompatible with modern `RTQI_SW`) |

### Why Raspberry Pi 5 Over Classic Jetson Nano B01
- **Software & OS lifecycle:** Runs Debian Bookworm (64-bit) with Python 3.11+, supporting `ultralytics>=8.3.0`, `opencv-python>=4.9.0`, `numpy>=1.26.0`, and `PySide6>=6.7.0` natively.
- **CPU & RAM headroom:** Quad Cortex-A76 @ 2.4 GHz (~2.5–3× faster CPU than A57) and 8 GB LPDDR4X vs Jetson Nano's fixed 4 GB shared pool.
- **Hardware & BOM:** 2-layer `RPi5_HAT` (`65 × 56 mm`, `CAT24C32` HAT+ ID EEPROM, `5.10 V` buck) is smaller, simpler, and scales cheaper than the 4-layer `Jetson_HAT` (`100 × 79 mm`).
- **Deployment mode:** Run `RTQI_SW` in **headless mode** (`--headless` via `systemd`) on the vehicle to keep RAM around ~1.0–1.8 GB and avoid GUI CPU overhead.

## Repository Layout

- **[rtqi/index.html](rtqi/index.html)** — **Master Unified Offline Portal** bringing together **Home, Platform Evaluation, RPi 5 (4 GB) Plan, Hardware (`RTQI_HW`), Software (`RTQI_SW`), Planning, Budget (INR ₹), and all 30 bundled docs + 10 visual assets** in one navigable website.
- **[platform_evaluation/](platform_evaluation/index.html)** — **Evaluation Hub** linking the HTML/PDF-ready RPi 5 (4 GB / 8 GB) vs Jetson Nano B01 report, standalone [RPi 5 (4 GB) execution plan](platform_evaluation/rpi5_4gb_plan.html), INR cost references, and `YOLO11n` → NCNN rationale.
- **[RTQI_HW/](RTQI_HW/README.md)** — Custom sensor/power HAT designs, verification suites, bring-up docs, and PCB cost estimates.
  - **[RPi5_HAT/](RTQI_HW/RPi5_HAT/README.md)** — **Primary** 2-layer KiCad Raspberry Pi 5 HAT+ (`NEO-F10N` L1/L5 GNSS + 1PPS, `ISM330DHCX` IMU, `IIS2MDC` magnetometer, `DS3231` RTC, dual-input PD/XT30 + `5.10 V / 5 A` buck, `CAT24C32` EEPROM).
  - **[Jetson_HAT/](RTQI_HW/Jetson_HAT)** — **Legacy** 4-layer Altium Jetson Nano B01 HAT (`Rev2_Prod`), preserved for reference.
  - **[PCB_Manufacture_Estimate/](RTQI_HW/PCB_Manufacture_Estimate/COST_ESTIMATE_REPORT.md)** — Formula-driven INR manufacturing & BOM cost estimates.
- **[RTQI_SW/](RTQI_SW/README.md)** — Real-time Python detection pipeline (`YOLOv12` / `YOLO11n` / `YOLOv8n` + `ByteTrack`), sensor abstraction, SQLite (WAL) storage, watchdog, and PySide6 analytics dashboard.

## Next Engineering Priorities
1. Fabricate and bench-verify `RPi5_HAT` (`Rev1_2Layer`), especially the `5.10 V / 5 A` buck under RPi 5 peak load before closing `J5`.
2. Port `ISM330DHCX` (SPI0), `IIS2MDC` (sensor hub I²C), `DS3231` (RTC), and `NEO-F10N` (`/dev/ttyAMA0` + `/dev/pps0`) drivers from `RTQI_HW/RPi5_HAT/POC/rtqi_rpi5_hat_poc.py` into `RTQI_SW/sensors/`.
3. Benchmark `YOLOv12n` vs `YOLO11n` / `YOLOv8n` NCNN exports (`imgsz=416` and `320`) on target RPi 5 hardware.
