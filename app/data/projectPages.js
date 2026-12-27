export const projectPages = [
  {
    slug: "exoskeleton",
    title: "Flex-Sensor Hand Exoskeleton",
    github: "https://github.com/rahat728/exoskeleton",
    tech: "ROS 2, URDF, RViz, ESP32, 3D Printing",
    prev: null,
    next: { title: "6-DOF Vision-Guided Pick & Place Robot", href: "/6dof-pick-place" },
    content: `<p><strong>A low-cost, portable, flex-sensor-driven hand exoskeleton for post-stroke rehabilitation — built around an ESP32, five MG90S micro-servos and a 3D-printed modular linkage, with a ROS 2 / URDF model validated in RViz.</strong></p>

<p><br /></p>

<p>Stroke is one of the leading causes of long-term disability worldwide, and hand function is especially slow to recover. Repetitive, task-specific finger training helps drive neuroplastic recovery, but therapist-led rehabilitation is expensive and often out of reach in low- and middle-income regions. This project is an ongoing effort to build an affordable alternative: a wearable hand exoskeleton that reads the user’s intended finger motion through passive flex sensors and drives each finger with a compact servo.</p>

<p><br /></p>

<h1>At a glance</h1>

<table>
  <tbody>
    <tr><th>Application</th><td>Post-stroke hand rehabilitation / assisted finger flexion</td></tr>
    <tr><th>Actuation</th><td>Five MG90S micro-servos, one per finger</td></tr>
    <tr><th>Controller</th><td>ESP32 + PCA9685 16-channel PWM driver over I²C</td></tr>
    <tr><th>Sensing</th><td>Passive resistive flex sensors in voltage dividers</td></tr>
    <tr><th>Structure</th><td>3D-printed PLA, modular per-finger rocker–link mechanism</td></tr>
    <tr><th>Simulation</th><td>ROS 2 Humble, URDF kinematic model, RViz</td></tr>
    <tr><th>Estimated cost</th><td>৳4,812 (≈US$150) for the components in the final cost table</td></tr>
    <tr><th>Current stage</th><td>Assembled 5-finger prototype, calibration and healthy-volunteer feasibility test completed; open-loop, closed-loop control pending</td></tr>
  </tbody>
</table>

<p><br /></p>

<p>The work was carried out as <strong>Group 5</strong> in the Department of Mechatronics Engineering at KUET with <strong>Bishwajit Paul</strong>. My contribution in this iteration was the ROS 2 / URDF kinematic model and the RViz simulation; the repository also contains the ESP32 WebUI firmware and the ROS 2 → ESP32 bridge.</p>

<p><br /></p>

<h1 id="system-overview">System overview</h1>

<p>The exoskeleton uses a master–slave architecture. Flex sensors mounted on a donor glove measure the intended bend of each finger, and the exoskeleton reproduces that trajectory on the impaired hand. The signal path has five stages: a flex-sensor voltage divider, ESP32 ADC sampling at roughly 100 Hz per channel, a software mapping from sensor reading to servo angle, a PCA9685 generating 50 Hz PWM over I²C, and five MG90S servos driving the finger linkages. An onboard Wi-Fi link allows optional monitoring from a browser.</p>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/system-architecture.png" alt="System architecture of the hand exoskeleton" /></p>
<center><h6>Fig. 1. System architecture: flex sensors → ESP32 → PCA9685 → MG90S servos → finger linkage.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/circuit-diagram.png" alt="Circuit diagram of the electronic subsystem" /></p>
<center><h6>Fig. 2. Circuit diagram. The logic supply and the 5 V/2 A servo rail share a common ground, with decoupling capacitors near the servo power rails.</h6></center>

<p><br /></p>

<h2 id="hardware">Hardware</h2>

<p>The electronics were chosen for cost, availability in the South Asian region and ease of assembly. An ESP32 provides dual-core processing at 240 MHz, Wi-Fi/BLE and enough ADC channels for the flex sensors, while the PCA9685 offloads PWM generation for up to sixteen servos. A dedicated 5 V/2 A regulator supplies the servos, and 100 nF / 220 µF capacitors suppress transients during simultaneous direction reversals.</p>

<p><br /></p>

<table>
  <thead>
    <tr><th>Component</th><th>Role</th></tr>
  </thead>
  <tbody>
    <tr><td>ESP32</td><td>ADC sampling, control loop, Wi-Fi telemetry (≈US$5)</td></tr>
    <tr><td>PCA9685</td><td>16-channel, 12-bit PWM over I²C; offloads servo pulse generation</td></tr>
    <tr><td>MG90S servo ×5</td><td>1.8–2.2 kg-cm metal-gear micro servo; one per finger</td></tr>
    <tr><td>Flex sensor ×5</td><td>Passive resistive bend sensing via a 10 kΩ divider</td></tr>
    <tr><td>3D-printed PLA frame</td><td>Modular per-finger assembly, palm base and wrist strap</td></tr>
  </tbody>
</table>

<p><br /></p>

<h2 id="fabrication">3D-printed structure</h2>

<p>The frame was designed in SolidWorks 2022 as a parametric model so the bridge pivot geometry could be adjusted quickly between iterations. Each finger is built from four bridges (input, proximal, middle, distal) connected by revolute joints aligned with the MCP, PIP, and DIP joints, so the frame follows the natural bending path of the finger. A linkage converts the rotation of one servo into coordinated flexion and extension of the three joints, with a single actuator per finger. The structure was printed with FDM in 1.75 mm PLA (0.2 mm layers, 20–30% cubic infill, 210 °C nozzle, 60 °C bed), oriented so the layer plane stayed perpendicular to the dominant bending axis for better inter-layer shear strength at the revolute joints. The full assembly mounts five fingers on a common palm base fixed to the hand with a wrist strap; two variants were printed (with and without the base) so each finger could be characterized before final assembly.</p>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/cad-finger-bridges.jpg" alt="CAD model of the index finger bridges" /></p>
<center><h6>Fig. 3. CAD model of a finger's four bridges: proximal, middle, distal and input.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/cad-index-finger.jpg" alt="Complete index finger CAD model" /></p>
<center><h6>Fig. 4. Complete CAD model of the index finger assembly.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/cad-linkage-mechanism.png" alt="Linkage mechanism of the finger" /></p>
<center><h6>Fig. 5. Linkage mechanism: one servo drives the input bridge to produce coordinated MCP–PIP–DIP flexion and extension.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/cad-all-five-fingers.jpg" alt="CAD model of all five fingers" /></p>
<center><h6>Fig. 6. CAD model of all five finger modules.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/cad-wrist-strap-base.jpg" alt="Wrist strap and base attached to fingers" /></p>
<center><h6>Fig. 7. Wrist strap and palm base attached to the finger modules.</h6></center>

<p><br /></p>

<div class="project-fig-grid">
  <div class="project-fig-grid-main">
    <img src="/assets/images/projects/exoskeleton/cad-complete-view-3.jpg" alt="Complete CAD design view (page 18, large view)" />
  </div>
  <div class="project-fig-grid-side">
    <img src="/assets/images/projects/exoskeleton/cad-complete-view-1.jpg" alt="Complete CAD design view (page 18, top view)" />
    <img src="/assets/images/projects/exoskeleton/cad-complete-view-2.jpg" alt="Complete CAD design view (page 18, bottom view)" />
  </div>
</div>
<center><h6>Figs. 8–10. Complete hand exoskeleton CAD design — all three views from the progress presentation (page 18).</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/printed-skeleton-base.jpg" alt="3D printed hand skeleton with base" /></p>
<p><img src="/assets/images/projects/exoskeleton/printed-skeleton-nobase.jpg" alt="3D printed hand skeleton without base" /></p>
<center><h6>Figs. 11–12. 3D-printed PLA hand skeleton (with and without base) used for per-finger characterization before final assembly.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/hand-skeleton.jpg" alt="Fabricated 3D-printed hand skeleton" /></p>
<center><h6>Fig. 13. Fabricated 3D-printed hand skeleton with all five finger modules, palm base and wrist strap.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/breadboard-setup.png" alt="Breadboard hardware setup" /></p>
<center><h6>Fig. 14. Breadboard prototype integrating the ESP32, PCA9685, MG90S servos and flex sensors.</h6></center>

<p><br /></p>

<h2 id="servo-replacement">Choosing the actuator: MG996R → MG90S</h2>

<p>The original design specified the MG996R for its high stall torque, but once the hand was assembled the motor proved impractical: at roughly 55 g each, five units put about 275 g at the palm, causing wrist fatigue within minutes, and the bulky housings could not be recessed into the palm base. The team switched to the MG90S, accepting roughly one-fifth of the stall torque in exchange for a four-fold mass reduction (≈275 g → ≈67 g), twice the speed and a much smaller footprint.</p>

<p><br /></p>

<table>
  <thead>
    <tr><th>Parameter</th><th>MG996R</th><th>MG90S</th></tr>
  </thead>
  <tbody>
    <tr><td>Type</td><td>Standard / high-torque</td><td>Micro servo</td></tr>
    <tr><td>Operating voltage</td><td>4.8–6.6 V</td><td>4.8–6.0 V</td></tr>
    <tr><td>Maximum torque</td><td>≈9.4–11 kg-cm</td><td>≈1.8–2.2 kg-cm</td></tr>
    <tr><td>Speed</td><td>0.15–0.19 s/60°</td><td>0.08–0.10 s/60°</td></tr>
    <tr><td>Weight</td><td>≈55 g</td><td>≈13.4 g</td></tr>
    <tr><td>Gear material</td><td>Metal</td><td>Metal</td></tr>
  </tbody>
</table>

<p><br /></p>

<p>The reduced torque is still sufficient: passive finger-flexion resistance in chronic stroke survivors is typically 0.3–1.2 N·m at the MCP joint, and with the linkage’s roughly 4:1 mechanical advantage the required servo torque is on the order of 0.4–1.5 kg-cm — comfortably inside the MG90S envelope.</p>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/servo-comparison.jpg" alt="MG996R versus MG90S servo comparison" /></p>
<center><h6>Fig. 15. Side-by-side comparison of the originally specified MG996R (a) and the replacement MG90S (b).</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/servo-assembly.jpg" alt="Five MG90S servos mounted in the palm base" /></p>
<center><h6>Fig. 16. Five MG90S servos mounted in the palm base, one per finger, with a single 6-pin JST harness.</h6></center>

<p><br /></p>

<h2 id="ros-simulation">ROS 2 simulation</h2>

<p>Before closing the loop on hardware, the kinematic model was validated in simulation. A URDF describes each finger as a serial chain of three revolute joints (MCP, PIP, DIP) connected by links matching the printed CAD geometry. The ROS 2 <code>joint_state_publisher</code> and <code>robot_state_publisher</code> nodes broadcast joint angles and compute forward kinematics, and RViz visualises the result in real time from GUI sliders or an external trajectory source.</p>

<p><br /></p>

<p>The simulation confirms that commanding the five servo angles together produces a coordinated flexion–extension cycle that matches the intended curl trajectory. It also exposed a minor kinematic singularity at the proximal interphalangeal joint when the MCP angle exceeds 75°, which has been addressed in the next CAD iteration.</p>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/rviz-simulation.png" alt="RViz visualization of the exoskeleton kinematic model" /></p>
<center><h6>Fig. 17. RViz visualisation of the exoskeleton kinematic model executing a coordinated flexion trajectory.</h6></center>

<p><br /></p>

<p>The repository contains the URDF, STL meshes, ROS 2 launch files, the ESP32 WebUI sketch and the Python bridge that maps <code>/joint_states</code> to the five servo channels.</p>

<p><br /></p>

<h1 id="evaluation">Experimental evaluation &amp; flex-sensor calibration</h1>

<p>The assembled prototype was evaluated in a preliminary feasibility study at KUET on the left hand of one healthy volunteer, with the forearm supported, the wrist strap fastened and the hand resting relaxed on a table. The ESP32 communicated with a PC over USB-serial at 115200 baud; five flex sensors were mounted on a fabric glove beneath the frame, one along the dorsal side of each finger, and calibrated before each trial by recording the ADC value with the finger fully extended and fully flexed. Servo angles were constrained to finger-specific limits throughout.</p>

<p><br /></p>

<p>In <strong>Manual mode</strong> the servos reached the commanded angles within those limits and the ESP32 returned the current angles after every update; in <strong>Auto Cycle mode</strong> (1.0 s per movement, 0.3 s pause, linear interpolation) all five fingers performed repeated grasp-and-release motion. The flex sensor forms a voltage divider with a 9.4 kΩ fixed resistor (two 4.7 kΩ in series) powered from 3.3 V and is read by the ESP32's 12-bit ADC at 200 Hz (5 ms interval), smoothed with a one-dimensional Kalman filter.</p>

<p><br /></p>

<table>
  <thead>
    <tr><th>Measurement</th><th>Result</th></tr>
  </thead>
  <tbody>
    <tr><td>Sensor characterization</td><td>15 samples: raw ADC 4095 → 3898, output 3.30 V → 3.14 V, flex resistance 0 → 475 Ω, bend 0 → 80.1%; linear fit <code>Bend (%) = 0.169·R + 0.41</code></td></tr>
    <tr><td>Usable span / noise</td><td>Only ≈250 ADC counts over the 0–600 Ω calibration range against ≈±50 counts of noise; the flat finger saturates the ADC at 4095</td></tr>
    <tr><td>Response time</td><td>121–208 ms over 12 trials on the index finger; mean ≈176 ms, median ≈182 ms</td></tr>
    <tr><td>Step response (100° command)</td><td>ADC began to fall ≈0.15 s after the command (from ≈4000 counts) and settled near 2500 counts after ≈1 s</td></tr>
    <tr><td>Actuation / torque</td><td>MG90S servos drove a relaxed hand through full flexion and extension; fingertip force was observed to be light but not measured, so behaviour on spastic or high-tone hands is unknown</td></tr>
    <tr><td>Prototype cost</td><td>৳4,812 — led by the five MG90S servos and the flex sensor (৳1,150 each) and the 3D-printed PLA frame (৳850)</td></tr>
  </tbody>
</table>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/fig10-bend-vs-resistance.png" alt="Bend percentage versus flex resistance with linear fit" /></p>
<center><h6>Fig. 18. Bend percentage versus flex resistance with the linear fit used for calibration.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/fig11-adc-vs-resistance.png" alt="ADC value versus flex resistance" /></p>
<p><img src="/assets/images/projects/exoskeleton/fig12-sensor-voltage.png" alt="Sensor output voltage" /></p>
<p><img src="/assets/images/projects/exoskeleton/fig13-bend-samples.png" alt="Bend level of each recorded sample" /></p>
<p><img src="/assets/images/projects/exoskeleton/fig14-resistance-bend.png" alt="Flex resistance and bend percentage per sample" /></p>
<center><h6>Figs. 19–22. ADC value, output voltage, bend level, flex resistance and bend percentage across the 15 recorded samples.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/fig15-response-time.png" alt="Response time per trial and response distribution" /></p>
<center><h6>Fig. 23. Response time per trial (left) and distribution (right) — index finger, 12 trials, mean ≈176 ms.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/exoskeleton/fig16-step-response.png" alt="Step response of the flex sensor to a 100 degree command" /></p>
<center><h6>Fig. 24. Flex-sensor step response to a commanded angle of 100°, beyond the 0–600 Ω characterization range.</h6></center>

<p><br /></p>

<p><strong>What these results do and do not show:</strong> the linear fit in Fig. 18 is an internal consistency check (both quantities derive from the same ADC reading), not an accuracy result. Tracking accuracy (RMSE/MAE between commanded servo angle and measured finger flexion), fingertip force, sensor-driven leader-follower control and tests on stroke patients have <em>not</em> been evaluated, and response time was measured on one finger only. Two mechanical issues also appeared during testing: some screws loosened under servo vibration, adding play in the linkage, and some printed PLA parts bent under load.</p>

<p><br /></p>

<h1 id="demos">Demo videos</h1>

<p>Short clips recorded during hardware testing, extracted from the group's final progress presentations:</p>

<p><br /></p>

<video controls preload="none" poster="https://rahat728.github.io/portfolio/assets/videos/exoskeleton/web-app-control.jpg" width="720">
  <source src="/assets/videos/exoskeleton/web-app-control.mp4" type="video/mp4" />
  Your browser does not support HTML5 video.
</video>
<center><h6>Real-time control of the five fingers through the ESP32 Web App.</h6></center>

<p><br /></p>

<video controls preload="none" poster="https://rahat728.github.io/portfolio/assets/videos/exoskeleton/gui-actuation.jpg" width="720">
  <source src="/assets/videos/exoskeleton/gui-actuation.mp4" type="video/mp4" />
  Your browser does not support HTML5 video.
</video>
<center><h6>Real-time GUI control and servo actuation of the assembled exoskeleton.</h6></center>

<p><br /></p>

<video controls preload="none" poster="https://rahat728.github.io/portfolio/assets/videos/exoskeleton/flex-sensor-detection.jpg" width="720">
  <source src="/assets/videos/exoskeleton/flex-sensor-detection.mp4" type="video/mp4" />
  Your browser does not support HTML5 video.
</video>
<center><h6>Flex-sensor-based finger motion detection.</h6></center>

<p><br /></p>

<h1 id="limitations">Current limitations</h1>

<ul>
  <li><strong>Open-loop control.</strong> There is no position or force feedback yet, which is a safety concern for patients with hypertonicity.</li>
  <li><strong>Coupled finger curl.</strong> One actuator per finger can only produce a single coupled trajectory, not independent MCP/PIP/DIP training.</li>
  <li><strong>Donor glove required.</strong> The flex-sensor input assumes a relatively healthy contralateral hand, limiting use for severe bilateral impairment.</li>
  <li><strong>PLA durability.</strong> PLA is brittle under impact and may crack if the user forcefully resists the device; PETG or nylon–carbon-fibre should be evaluated.</li>
  <li><strong>Breadboard prototype.</strong> The current wiring is functional but not mechanically robust; a custom perfboard is planned.</li>
</ul>

<p><br /></p>

<h1 id="next-steps">Next steps</h1>

<p>Building on the calibration data and feasibility test below, the immediate plan is to improve the sensor signal conditioning (smaller fixed resistor, 100 nF capacitor and soldered joints), secure the fasteners and stiffen the printed links, and move the electronics to a custom perfboard. After that comes one flex sensor per finger, a closed-loop PID controller that tracks the flex-sensor reference trajectory, a current-sense circuit for indirect force estimation, a pilot usability study, and — after ethics approval — evaluation on chronic stroke survivors using the Fugl–Meyer Assessment. A Wi-Fi therapist dashboard and an IMU module for tremor compensation are also planned.</p>

<p><br /></p>

<h1 id="report">Report &amp; code</h1>

<p>Co-authored with <strong>Bishwajit Paul</strong> (Group 5, MTE, KUET). The written reports and all source files are available:</p>

<ul>
  <li><a href="/assets/docs/exoskeleton-final-report.pdf" target="_blank" rel="noopener noreferrer"><u>Final project report (PDF, 21 pages) — methodology, calibration, response time, cost and feasibility test</u></a></li>
  <li><a href="/assets/docs/exoskeleton-report.pdf" target="_blank" rel="noopener noreferrer"><u>IEEE-format paper (PDF, 6 pages) — actuator replacement, hardware setup and RViz simulation</u></a></li>
  <li><a href="https://github.com/rahat728/exoskeleton" target="_blank" rel="noopener noreferrer"><u>Source code, URDF, meshes and ESP32 firmware</u></a></li>
</ul>

<p><br /></p>

<div class="project-note">
  <h3>Project status — what is still pending</h3>
  <p>Demo videos, flex-sensor characterization and the first healthy-volunteer feasibility test have been added above. This is still an active prototype; the following items remain:</p>
  <ul>
    <li><strong>Closed-loop results</strong> — PID tracking performance, sensor-driven leader-follower control, tracking accuracy (RMSE/MAE), fingertip force and current-sense force estimates.</li>
    <li><strong>Final integrated prototype</strong> — photos of the perfboard version, secure fasteners and a stiffer printed structure; the current build uses a breadboard and showed loose screws and bent PLA parts.</li>
    <li><strong>Safety features</strong> — a speed limit for GUI and sensor-driven commands, a signal-timeout response and an emergency stop before any patient use.</li>
    <li><strong>Clinical user testing</strong> — the pilot study with stroke survivors and Fugl–Meyer assessment (only one healthy volunteer has been tested so far).</li>
    <li><strong>Publication</strong> — no peer-reviewed paper or DOI yet; the two documents linked above are a course report and an IEEE-format project paper.</li>
  </ul>
  <p>More material will be added as the next phase is completed.</p>
</div>

<p><br /><br /></p>`,
  },
  {
    slug: "6dof-pick-place",
    title: "6-DOF Vision-Guided Pick & Place Robot",
    github: "https://github.com/rahat728/6-dof-rm",
    tech: "YOLOv8, Computer Vision, Inverse Kinematics, ESP32, Python",
    prev: { title: "Flex-Sensor Hand Exoskeleton", href: "/exoskeleton" },
    next: { title: "Quadruped Crowd Navigation", href: "/crowdnav" },
    content: `<p><strong>An affordable (~5500 BDT / ≈US$50) six-degree-of-freedom manipulator that uses a webcam and YOLOv8 to find objects and a regression-based inverse-kinematics solver to pick them up from arbitrary positions — no fixed coordinates, no manual intervention.</strong></p>

<p><br /></p>

<p>Conventional pick-and-place arms are programmed for fixed coordinates, so they cannot cope when a target is moved. This project replaces those fixed poses with a real-time vision pipeline: an overhead USB webcam captures the workspace, a custom YOLOv8 model detects the target bottle and returns its bounding-box centre, the pixel coordinates are mapped into the robot workspace, and a regression model predicts the six joint angles needed to reach the object. An ESP32 then drives six servo motors through a PCA9685 PWM driver to approach, grasp, transfer, and release the item.</p>

<p><br /></p>

<h1>At a glance</h1>

<table>
  <tbody>
    <tr><th>Kinematic configuration</th><td>6-DOF serial manipulator, modelled with standard Denavit–Hartenberg parameters</td></tr>
    <tr><th>Perception</th><td>Overhead USB webcam + custom YOLOv8 bottle detector</td></tr>
    <tr><th>Inverse kinematics</th><td>Linear regression fitted to the analytical DH solution</td></tr>
    <tr><th>Controller</th><td>ESP32 DevKit → PCA9685 (I²C) → six servo motors</td></tr>
    <tr><th>Dataset</th><td>168 annotated bottle images (134 train / 17 validation / 17 test)</td></tr>
    <tr><th>Pick-and-place success</th><td>89% — 89 successful trials out of 100</td></tr>
    <tr><th>IK accuracy</th><td>Below 1° per joint versus the analytical solution</td></tr>
    <tr><th>Component cost</th><td>≈5500 BDT (≈US$50)</td></tr>
  </tbody>
</table>

<p><br /></p>

<p>This work was co-authored with <strong>Hafizur Rahman</strong> and <strong>Md Shohanur Rahman</strong> in the Department of Mechatronics Engineering at KUET, and written up as the manuscript <em>“Vision-Guided Pick-and-Place Robotic Manipulator Using Regression-Based Inverse Kinematics,”</em> submitted to RAAICON.</p>

<p><br /></p>

<h1 id="system-overview">System overview</h1>

<p>The system is built entirely from off-the-shelf parts: an ESP32 as the central controller, a PCA9685 16-channel PWM driver communicating over I²C, six high-torque servos for the base, shoulder, elbow, wrist and gripper, and a standard USB webcam for perception. Offloading the PWM generation to the PCA9685 keeps the microcontroller free to receive joint commands and coordinate the motion.</p>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/components.jpg" alt="Hardware components used in the project" /></p>
<center><h6>Fig. 1. Required components: ESP32 DevKit, servo motor, PCA9685 driver and USB webcam.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/layout.png" alt="Manipulator working layout" /></p>
<center><h6>Fig. 2. Manipulator working layout with the overhead camera observing the workspace.</h6></center>

<p><br /></p>

<h2 id="vision-pipeline">Vision pipeline</h2>

<p>The webcam continuously streams 2D images of the workspace to a Python process running YOLOv8. The detector returns the bottle’s bounding box, whose centre gives the pixel coordinates of the target. Those image coordinates are then transformed into the robot workspace to estimate a Cartesian target position \\((x, y, z)\\), which is passed to the inverse-kinematics module. The complete image-to-placement workflow is shown below.</p>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/workflow.png" alt="Complete system workflow" /></p>
<center><h6>Fig. 3. Complete system workflow from image capture to object placement.</h6></center>

<p><br /></p>

<p>The detector was trained on 168 images captured with the same camera and workspace used at deployment, so the appearance, scale and lighting closely match inference conditions. Images were collected from independent bottle placements and split into 134 training, 17 validation and 17 test images. The small dataset is the main statistical limitation of the work — the validation and test metrics should be read as indicative rather than population-level guarantees.</p>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/dataset-split.png" alt="Dataset distribution" /></p>
<center><h6>Fig. 4. Distribution of the bottle-image dataset across the training, validation and test subsets (134/17/17).</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/training-curves.png" alt="YOLOv8 training and validation curves" /></p>
<center><h6>Fig. 5. Training and validation behaviour of the YOLOv8 bottle detector.</h6></center>

<p><br /></p>

<h2 id="inverse-kinematics">Inverse kinematics</h2>

<p>Forward kinematics is modelled with homogeneous DH transforms, and the base-to-end-effector transform is the product of the six individual joint transforms:</p>

\\[ T_0^6 = \\prod_{i=1}^{6} {}^{i-1}T_i(\\theta_i) \\]

<p>Rather than solving the inverse analytically at run time, a linear regression model is trained directly on the analytical DH mapping to approximate the joint angles \\(\\hat{\\theta}\\) from the vision-derived target position:</p>

\\[ \\hat{\\theta} = f(x, y, z) \\]

<p>This keeps inference cheap enough for the embedded real-time loop while staying within 1° per joint of the exact solution. Compared with iterative numerical solvers it is initialization-free, and compared with neural-network IK it needs only a small, cheaply generated training set.</p>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/ik-validation.png" alt="Regression-predicted versus analytical joint angles" /></p>
<center><h6>Fig. 6. Regression-predicted joint angles closely tracking the analytical DH solution.</h6></center>

<p><br /></p>

<h2 id="pick-and-place">Pick and place</h2>

<p>During each cycle the arm approaches the computed pose, grasps the bottle, follows a smooth planned trajectory to the destination, and releases it without any human interaction in the workspace.</p>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/detection.jpg" alt="Object detection" /></p>
<center><h6>Fig. 7. The bottle is detected and its centre coordinate is displayed.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/pickup.jpg" alt="Object pickup" /></p>
<center><h6>Fig. 8. The manipulator grasps the detected bottle.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/trajectory.jpg" alt="Trajectory following" /></p>
<center><h6>Fig. 9. Following the planned trajectory.</h6></center>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/placement.jpg" alt="Object placement" /></p>
<center><h6>Fig. 10. Releasing the object at the fixed destination.</h6></center>

<p><br /></p>

<h1 id="results">Results</h1>

<p>Across 100 continuous physical trials — each scored successful only if the bottle was picked, transported and released at the destination without manual intervention — the system completed <strong>89 trials successfully (89%)</strong>. The dominant failure modes were mechanical rather than perceptual: gripper misalignment or slip during transfer, servo backlash, and occasional bottle tipping during gripper closure.</p>

<p><br /></p>

<table>
  <thead>
    <tr><th>Failure mode</th><th>Stage</th><th>Trials</th></tr>
  </thead>
  <tbody>
    <tr><td>Gripper misalignment / slip during transfer</td><td>Grasp–transfer</td><td>4</td></tr>
    <tr><td>Joint backlash / mechanical drift (servos)</td><td>Approach–grasp</td><td>3</td></tr>
    <tr><td>Localization drift near workspace boundary</td><td>Detection–localization</td><td>2</td></tr>
    <tr><td>Bottle tipping during gripper closure</td><td>Grasp</td><td>2</td></tr>
    <tr><th>Total</th><td>—</td><th>11</th></tr>
  </tbody>
</table>

<p><br /></p>

<p>The retained detector achieved the following validation results. Because the validation and test subsets contain only 17 images each, these numbers carry non-negligible sampling error and are best treated as indicative estimates.</p>

<p><br /></p>

<table>
  <thead>
    <tr><th>Metric</th><th>Validation result</th></tr>
  </thead>
  <tbody>
    <tr><td>Precision</td><td>0.872</td></tr>
    <tr><td>Recall</td><td>0.750</td></tr>
    <tr><td>F1-score</td><td>0.806</td></tr>
    <tr><td>mAP@0.5</td><td>0.690</td></tr>
    <tr><td>mAP@0.5:0.95</td><td>0.661</td></tr>
  </tbody>
</table>

<p><br /></p>

<p><img src="/assets/images/projects/6dof/confusion-matrix.png" alt="Confusion matrix of the bottle detector" /></p>
<center><h6>Fig. 11. Confusion matrix of the bottle detector.</h6></center>

<p><br /></p>

<h1 id="limitations">Limitations &amp; next steps</h1>

<ul>
  <li><strong>Small dataset.</strong> 17 validation and 17 test images make the detection metrics statistically weak; a larger, independently annotated dataset is the highest-value improvement.</li>
  <li><strong>Grasp reliability.</strong> Most residual failures come from the mechanical gripper and servo backlash, not from perception or kinematics. A better gripper design and closed-loop joint feedback would help.</li>
  <li><strong>Lighting sensitivity.</strong> Trials were run under nominally constant indoor illumination, so robustness to changing light is still untested.</li>
  <li><strong>Irregular objects.</strong> Grasp precision drops for objects that are not bottle-shaped.</li>
  <li><strong>Trajectory planning.</strong> The current path does not yet include smooth trajectory planning or dynamic obstacle avoidance.</li>
</ul>

<p><br /></p>

<div class="project-note">
  <h3>Project status — what is still pending</h3>
  <p>This page is built from the conference manuscript, which is currently the only material in the repository. The following items would make the project page complete:</p>
  <ul>
    <li><strong>Demo video</strong> — a short clip of a full pick-and-place cycle (or a few trials) is not available yet.</li>
    <li><strong>Source code</strong> — the ESP32/Arduino firmware, the Python YOLOv8 + IK scripts, and the camera-to-robot calibration files are not published. The original files are being tracked down; if they cannot be recovered, this part will be rebuilt.</li>
    <li><strong>Dataset &amp; trained model</strong> — the 168 annotated images and the trained YOLOv8 weights (<code>.pt</code>) are not public.</li>
    <li><strong>Publication</strong> — the RAAICON submission was not accepted, so there is no DOI or official publication link yet. The manuscript can be revised for another venue.</li>
    <li><strong>Role &amp; contribution</strong> — a short description of my specific contribution to the project still needs to be added.</li>
    <li><strong>High-resolution photos</strong> — the current figures were extracted from the paper at low resolution; a proper hero photo and gallery would look sharper.</li>
    <li><strong>README &amp; wiring guide</strong> — a bill of materials, wiring diagram and calibration steps would help anyone reproduce the build.</li>
  </ul>
  <p>Have any of these? Send them over and this page can be updated.</p>
</div>

<p><br /><br /></p>`,
  },
  {
    slug: "crowdnav",
    title: "Quadruped Crowd Navigation",
    github: "https://github.com/katie-hughes/brne_social_nav",
    tech: "ROS 2, C++, Optimal Control",
    prev: { title: "6-DOF Vision-Guided Pick & Place Robot", href: "/6dof-pick-place" },
    next: {"title": "Low Level Quadruped Gait", "href": "/unitree"},
    content: "<p>For my capstone project for my MS in Robotics degree at Northwestern University, I implemented the Bayes Rule Nash Equilibrium (BRNE) algorithm onto a Unitree Go1 robot using ROS 2. This allowed the robot to efficiently navigate through large crowds of people without collisions.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/AT1-DU1vktA\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h1 id=\"brne-algorithm\">BRNE Algorithm</h1>\n\n<p>The BRNE algorithm was developed by Muchen Sun, my mentor for this project. The core idea of this algorithm is to model the strategy of each agent in the distribution space rather than a discrete path. A simple Bayesian update scheme to the distributions of each agent is guaranteed to converge to a global <a href=\"https://en.wikipedia.org/wiki/Nash_equilibrium\" target=\"_blank\"><u>Nash equilibrium</u></a> – where each agent has an optimal path, and no strategy that any of the agents can take can improve their own trajectory.</p>\n\n<p><br /></p>\n\n<p>The BRNE algorithm produces trajectories that minimize a cost function of the following form:</p>\n\n\\[a_3 \\cdot \\left(2 - \\frac{2}{1 + \\exp\\left(-a_1 \\cdot d^{a_2}\\right)} \\right)\\]\n\n<p>Where \\(d\\) is the distance between two agents, and \\(a_1\\), \\(a_2\\), and \\(a_3\\) are parameters that adjust how close the agents are willing to come to each other during their trajectory. This function can be thought of as the “risk” of this trajectory point.</p>\n\n<p><img src=\"/assets/images/projects/crowdnav/costs.gif\" alt=\"Description\" /></p>\n<center><h6>Visualization of the cost function for the BRNE algorithm.</h6></center>\n\n<p><br /></p>\n\n<p>The first step in this algorithm is to generate trajectory samples for all agents. After this, the maximum cost for all trajectory samples between all pairs of agents is computed, which quantifies how “risky” each of these trajectories are. Finally, there is an iterative Bayesian update process which assigns a weight to every agents’ possible trajectories. The optimal trajectory for each agent is the weighted sum of these samples. A simple example with two agents is outlined below.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/crowdnav/BRNE-visualization.png\" alt=\"Description\" /></p>\n<center><h6>In this example, two agents are in a hallway. The blue agent wants to walk to the right and the orange agent wants to walk to the left, and their nominal desired paths if no other agents were present are described by the dotted line. The left panel shows the randomly generated trajectory samples for each agent, and the right panel shows the optimal trajectories after 10 Bayesian updates. This also includes a final collision check to ensure that the samples that go out of the hallway's bounds are not considered. </h6></center>\n\n<p><br /></p>\n\n<p>There are a few add-ons for controlling a robot in practice. Every iteration, the algorithm should receive the most up to date pedestrian data as well as robot location. It uses this to generate a set number of trajectory samples for each pedestrian using a Gaussian process parameterized by the agent’s intent and flexibility – which are also tunable parameters. The robot is modeled as a differential drive system and its samples are generated in the control space of linear and angular velocity. After the BRNE optimization, the controls that lead to the optimal robot path are published. BRNE’s updates to the trajectory plan should occur at a goal rate of 10 Hz.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/crowdnav/traj_samples_orig.png\" alt=\"Description\" /></p>\n<center><h6>Comparing trajectories of the robot and a pedestrian which are heading towards each other. 196 samples were generated, each simulating 25 timesteps of the trajectory. </h6></center>\n\n<p><br /></p>\n\n<h2 id=\"c-and-ros-2-development\">C++ and ROS 2 Development</h2>\n\n<p>My contribution to this algorithm has involved converting existing code from Python to C++ and optimizing some matrix calculations. The <a href=\"https://github.com/katie-hughes/brne_social_nav/blob/main/brne_py/brne_py/brne.py\" target=\"_blank\"><u>Python version</u></a> of this algorithm uses <a href=\"https://numba.pydata.org/\" target=\"_blank\"><u>Numba</u></a> for optimization. This has successfully worked in field tests, but requires around 20 seconds every time running to compile. Additionally, through stress tests, I found that the runtime blows up when the algorithm considers more than 4 agents (including the robot) – see below.</p>\n\n<p><br /></p>\n\n<p>My <a href=\"https://github.com/katie-hughes/brne_social_nav/tree/main/brnelib\" target=\"_blank\"><u>C++ BRNE Library</u></a> uses <a href=\"https://arma.sourceforge.net/\" target=\"_blank\"><u>Armadillo</u></a> for matrix operations and <a href=\"https://www.openmp.org/\" target=\"_blank\"><u>OpenMP</u></a> for parallelization. I was also able to reduce the number of loops in a few core functions by using Armadillo to apply the same operation to all elements of a matrix, as well as exploing the symmetry of the cost function between each pair of agents to reduce the number of matrix operations needed during its calculation. The resulting speed is marginally faster than Python for small numbers of pedestrians, does not blow up at 5 agents, and even scales more efficiently if more agents need to be considered in the future. I also created some unit tests in order to confirm the numeric accuracy of the algorithm if more optimizations are added.</p>\n\n<p><img src=\"/assets/images/projects/crowdnav/brne_speed_errorbar_cutoff8.png\" alt=\"Description\" /></p>\n<center><h6>These times were generated running the appropriate BRNE ROS node in simulation using 196 samples per agent and 25 timesteps per sampled trajectory. The scatterplot points are the average computation time and the errorbars are the standard deviation over 100 timer iterations. </h6></center>\n\n<p>In addition, I created a ROS 2 C++ package to wrap around this library. When given pedestrian data and robot odometry information, it will use BRNE optimization to publish the optimal trajectory at 10 Hz. Before I started to incorporate real pedestrian and odometry data, I created a simulation to test the runtime and performance of the algorithm with both static and moving pedestrian locations – shown below.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/n0jFrcrVtVI\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h1 id=\"system-design\">System Design</h1>\n\n<p>As the BRNE trajectory updates should be published at 10 Hz, the perception data (robot odometry and pedestrian positions/velocities) needs to be published faster than this baseline. The biggest challenge with this project was figuring out the best way to obtain the necessary perception information at the necessary update rate.</p>\n\n<p><img src=\"/assets/images/projects/crowdnav/SystemDesignBase2.png\" alt=\"Description\" /></p>\n<center><h6>Base Level System Design. I am using the control node in the \n<a href=\"https://github.com/ngmor/unitree_nav\" target=\"_blank\"><u>unitree_nav package</u></a> to process the commanded robot velocity from the trajectory plan into high level Unitree SDK commands. </h6></center>\n\n<p>As a baseline, I needed to run ROS 2 nodes both on my computer and on the onboard Jetson devices inside the robot. Alongside Matthew Elwin, I set up the Wifi hotspot on the Unitree’s Raspberry Pi to behave as a bridge between WiFi and Ethernet. This allowed me to run ROS 2 nodes on any device in this network and made the system truly wireless.</p>\n\n<h2 id=\"final-system-design-orin-nano--zed-2i\">Final System Design: Orin Nano + ZED 2i</h2>\n<p>The current system uses a Jetson Orin Nano board and ZED 2i camera mounted onto the robot to handle the perception updates. The ZED camera provides <a href=\"https://www.stereolabs.com/docs/positional-tracking/\" target=\"_blank\"><u>robust visual odometry</u></a> and has built in ML models that are capable of <a href=\"https://www.stereolabs.com/docs/object-detection/\" target=\"_blank\"><u>3D object tracking</u></a> – including pedestrian tracking. The Orin Nano has CUDA and a strong enough GPU to handle the requirements of the ZED SDK. As NVIDIA only supports up to Ubuntu 20.04 for the Orin Nano, and all of my other devices in my network are running 22.04 and ROS 2 Humble, I am using  <a href=\"https://nvidia-isaac-ros.github.io/getting_started/isaac_ros_buildfarm_cdn.html\" target=\"_blank\"><u>Isaac ROS</u></a> (a 20.04, GPU-powered version of Humble) to ensure that all topics can still be seen throughout the network. Additionally, I created a custom power cable with a DC-DC converter to power the Orin Nano at the appropriate voltage from the battery inside of the Go1 (thanks to Davin Landry for the help!).</p>\n\n<p><br /></p>\n\n<p>The core BRNE algorithm executes on my external computer as the Orin Nano does not have good enough CPU for the trajectory optimization calculations. In the future, it might be possible to use CUDA to optimize the performance of the algorithm to this device, and once again have everything onboard.</p>\n\n<p><img src=\"/assets/images/projects/crowdnav/OrinNanoDesign3.png\" alt=\"Description\" /></p>\n<center><h6>System design with an onboard Orin Nano (thanks to David Dorf for designing and printing the Orin/ZED mount!)</h6></center>\n\n<p>I went through two previous system designs before settling on this one. Check out some more details on what these systems looked like and why I didn’t continue with them below.</p>\n<details>\n  <summary><b>Previous System Designs</b></summary>\n\n  <h2>Iteration 1: All Unitree Hardware</h2>\n\n  <p>The first plan for the system design was to use the built in USB cameras to the Unitree as well as the RS-Helios-16P LiDAR module it came with to provide the perception data. The Unitree Go1 internally has two Jetson Nano boards (one in the head and one in the body) and one Jetson Xavier board (in the body). The Jetson Nano boards are connected to USB cameras that are in the head and the right and left of the body. The idea was to have the Jetson Nano boards running YOLO-based people detection models which would feed into the BRNE algorithm. If this could be running on both Jetson Nano boards, you could track people from the front as well as the side of the robot, which is a big advantage over using a single camera. The odometry would come from using <a href=\"https://github.com/ngmor/unitree_nav\" target=\"_blank\"><u>the unitree_nav package</u></a> on the onbard Jetson Xavier which uses ICP odometry. </p>\n\n  <br />\n\n  <img src=\"/assets/images/projects/crowdnav/LidarDesign2.png\" alt=\"Iteration1\" />\n  <center><h6>Proposed system design with onboard LiDAR and onboard Unitree USB cameras.</h6></center>\n\n  <p>There were a number of problems with this system. First, interacting with the Unitree cameras was very difficult. The cameras are unreadable by default, unlocked when you use the closed-source Unitree Camera SDK, and locked again when you stop using it. The Unitree camera SDK is also buggy and and has dependencies on very old versions of OpenCV, which makes it difficult to compile on a 22.04 system for use with ROS 2. For around three weeks, I tried to find a workaround that would allow me to read from their cameras using standard Linux tools -- check out <a href=\"https://katie-hughes.github.io/cameras/\" target=\"_blank\"><u>this post</u></a> for more information on my reverse engineering progress -- but ultimately found it too much of a time sink. </p>\n\n  <br />\n\n  <p>The main reason this system was not feasible was because the onboard Jetson boards on the Unitree were too slow. After setting up the LiDAR and running the nav2 stack on the Jetson Xavier, I only received odometry updates at 5 Hz. Mapping and localizing at the same time was not possible as if the robot moved too quickly, the map would not generate correctly, so I used pre-built maps of my testing environment made by manually teleoperating the robot very slowly. The need to have a map ahead of time also severely limited the deployability of this robot. Ultimately, I did not even attempt to deploy a people detection model on the Jetson Nanos, since if the more powerful Jetson Xavier could not compute relatively simple odometry updates quickly enough, there was no chance that a more complicated ML model on the Jetson Nano would be able to keep up with the speed requirements. </p>\n\n  <br />\n\n  <h2>Iteration 2: Laptop Mount + ZED 2i</h2>\n  <p>As pedestrian tracking and odometry updates from the onboard Unitree devices was not feasible, we moved to using a ZED 2i camera. The constraint of using the ZED is that it requires CUDA and a powerful GPU, which none of the onboard Jetson boards were able to provide. For this purpose, we mounted a System76 Adder WS laptop to the back of the Unitree so that it could process the perception information. Since the BRNE algorithm is CPU intensive while ZED processing is GPU intensive, it is possible to run essentially the entire system on this mounted laptop. </p>\n\n  <img src=\"/assets/images/projects/crowdnav/LaptopMountDesign.png\" alt=\"Iteration2\" />\n  <center><h6>System design with an onboard laptop (thanks to Davin Landry and David Dorf for designing and printing the laptop mount!)</h6></center>\n\n  <p>While this performs all of the relevant computation onboard, there are some downsides to this approach. First, it was difficult to design a mount that securely held the laptop on the back of the robot. The robot had trouble with agile movements and was more prone to falling over from imbalance. With all of the extra weight, the motors also overheated faster, and devices onboard the robot tended to fail sooner (namely the Raspberry Pi provided WIFI hotspot).</p>\n\n</details>\n\n<p><br /></p>\n\n<h2 id=\"additional-visual-processing\">Additional Visual Processing</h2>\n\n<p>The BRNE algorithm needs the position and velocity of nearby pedestrians. While the ZED camera is very robust at tracking pedestrian position, its velocity estimate is not very consistent. We found it was a better estimate to do a simple frame-to-frame velocity calculation by comparing the location of each pedestrian in subsequent frames and dividing by the time difference between the updates. This is also run on the Orin Nano and results are shown below. While this approach is still not perfect, it is significantly smoother than using the raw message data.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/crowdnav/f2f.gif\" alt=\"Description\" /></p>\n<center><h6>Result of pedestrian position tracking from the ZED camera and my custom frame-to-frame velocity estimation. </h6></center>\n\n<p>I created a custom <code class=\"language-plaintext highlighter-rouge\">Pedestrian</code> message type that was more concise than the ZED topic, containing only position, velocity, ID, and timestamp. As the pedestrians are detected relative to the ZED frame, I broadcasted their location using <code class=\"language-plaintext highlighter-rouge\">tf</code> in order to convert them into the world frame. I also created an additional <code class=\"language-plaintext highlighter-rouge\">tf</code> frame to connect the location of the ZED camera frame (and the origin of the ZED’s odometry) to be statically offset from the center of the robot, creating a new odometry topic with the same offset. This allows me to generate the optimal controls with respect to the location of the center of the robot.</p>\n\n<p><br /></p>\n\n<h1 id=\"results\">Results</h1>\n\n<p>I’ve created a stable platform that is available to run more experiments on social navigation in the future. We’ve verified that this robot can successfully operate in crowded spaces and has a high level of reactiveness to pedestrians. Having the ability to test features of this algorithm on a physical robot with real people will help improve the functionality of BRNE in the future. Additionally, my simulation framework is an easy way to test tuning parameters and characterizing the runtime. Below is a compilation of many of my final tests, where we tried to put the system under as much stress as possible to understand its limitations.</p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/vRVslGmfSYQ\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h1 id=\"future-work\">Future Work</h1>\n\n<p>There are a lot of ways that the system I’ve made could be added to or improved on, and I am really excited to see how it evolves in the future! Below I’ve listed a few of my ideas for new work.</p>\n\n<ul>\n  <li>Run the BRNE algorithm onboard the Orin Nano, or another mounted device such as the more powerful Orin AGX.</li>\n  <li>Adjust the robot’s sampling. Currently, the robot is modeled as a simple differential drive system and the samples are generated over a space of linear velocity and angular velocity. However, the Unitree robot is omnidirectional, and the controls can consist of \\(v_x\\), \\(v_y\\), and \\(v_\\theta\\). It also may be beneficial to consider controls that can vary over the planning horizon as opposed to only considering constant linear and angular velocity.</li>\n  <li>The pedestrian velocity estimation could be smoothed out by using a filter, although it’s unclear how much of an effect this would have on the resulting trajectories.</li>\n  <li>Visual odometry from the ZED was pretty robust, but drifts when people are very close to the camera. If this system is to be used in even denser crowds, a better odometry solution is needed.</li>\n  <li>One of the biggest problems the robot had during testing was walking outside the predefined bounds of the space. As a related point, the BRNE algorithm currently has no way of recognizing non-pedestrian obstacles. Considering static obstacles as “agents” with zero velocity would make this a general purpose planner, although this would require a huge re-work to both the algorithm and the visual processing.</li>\n</ul>\n\n<p><br /></p>\n\n<h1 id=\"references\">References</h1>\n<ul>\n  <li>Muchen Sun, Francesca Baldini, Peter Trautman, and Todd Murphey. ”<strong>Move Beyond Trajectories: Distribution Space Coupling for Crowd Navigation.</strong>” In <em>Robotics: Science and Systems (RSS)</em>. Virtual, 2021.\n    <ul>\n      <li><a href=\"https://www.roboticsproceedings.org/rss17/p053.pdf\" target=\"_blank\"><u>Link to PDF</u></a></li>\n    </ul>\n  </li>\n  <li>Muchen Sun, Francesca Baldini, Peter Trautman, and Todd Murphey. ”<strong>Mixed-Strategy Nash Equilibrium for Crowd Navigation</strong>.” <em>Under Review</em>. 2023.</li>\n</ul>\n\n<p><br /></p>\n<h1 id=\"acknowledgments\">Acknowledgments</h1>\n\n<p>Thank you to everyone who helped me through this project!</p>\n\n<ul>\n  <li><a href=\"https://muchen-sun.com/\" target=\"_blank\"><u>Muchen Sun</u></a></li>\n  <li><a href=\"https://murpheylab.github.io/\" target=\"_blank\"><u>Todd Murphey</u></a></li>\n  <li><a href=\"https://robotics.northwestern.edu/people/profiles/faculty/elwin-matt.html\" target=\"_blank\"><u>Matthew Elwin</u></a></li>\n  <li><a href=\"https://dlandry97.github.io/Davin_Landry/\" target=\"_blank\"><u>Davin Landry</u></a></li>\n  <li><a href=\"https://www.daviddorf.com/\" target=\"_blank\"><u>David Dorf</u></a></li>\n</ul>\n\n<p><br /></p>\n\n<details>\n  <summary><b>Video Archive</b></summary>\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/HHSMcfS-1u4\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n  <br />\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/ITsKZ7eEZUY\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n  <br />\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/kkvdkUThQ_E\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n  <br />\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/aoRcOXswA70\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n  <br />\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/rSiHWG69YVA\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n  <br />\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/B1oihg262rQ\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n  <br />\n  <div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/BboH0EfObbY\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n</details>\n\n<p><br /><br /></p>",
  },
  {
    slug: "unitree",
    title: "Low Level Quadruped Gait",
    github: "https://github.com/katie-hughes/UnitreeGoGait",
    tech: "ROS 2, C++, Trajectory Generation",
    prev: {"title": "Quadruped Crowd Navigation", "href": "/crowdnav"},
    next: {"title": "Robot Jenga Assistant", "href": "/jenga"},
    content: "<p>For this project, I developed low level control of a Unitree Go1 quadruped robot using ROS 2. This implements a trotting gait that is capable of walking forwards, backwards, left, and right. Parameters such as the step length, height, and speed are configurable. Additionally, I developed a custom stand-up and lie-down procedure.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/U9nrrmEL1Oc\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h1 id=\"generating-feet-trajectories\">Generating Feet Trajectories</h1>\n<p>The trajectory that the robot’s foot should follow needs to be smooth and continuous. A common method to generate such paths is Bézier curves, which have been used in similar quadruped walking gaits such as the <a href=\"https://dspace.mit.edu/handle/1721.1/98270\" target=\"_blank\"><u>MIT Mini Cheetah</u></a>. A Bézier curve \\(B(t)\\) for \\(t \\in [0, 1]\\) can be generated from a set of control points \\(P_1, \\dots P_n\\) via the following <a href=\"https://en.wikipedia.org/wiki/B%C3%A9zier_curve\" target=\"_blank\"><u>explicit definition</u></a>.</p>\n\n\\[B(t) = \\sum_{i = 0}^n \\begin{pmatrix} n \\\\ i \\end{pmatrix} (1-t)^{n-i}t^i P_i\\]\n\n<p>I followed the MIT Mini Cheetah implementation and generated a Bézier curve with 12 control points. These form the “swing-phase” trajectory, or the portion of the gait where the foot is off the ground. They are parameterized by the variables listed in the table below. \\(\\text{stand}_{x,y}\\) are the coordinates of the foot with respect to the hip joint when the robot is standing still. \\(L_{span}\\) is half of the “stroke length”, which is the distance traveled forward with each step. \\(\\Delta L\\) and \\(\\delta L\\) are small values that affect how quickly the velocity of the foot changes in the \\(x\\) direction. \\(Y_{span}\\) and \\(\\Delta Y\\) affect the stepping height of the foot and how quickly the \\(y\\) velocity of the foot changes. More information on the details of these control points are found in the <a href=\"https://dspace.mit.edu/handle/1721.1/98270\" target=\"_blank\"><u>MIT Mini Cheetah paper</u></a>.</p>\n\n<p><br /></p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Index</th>\n      <th>Control X coordinate</th>\n      <th>Control Y coordinate</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>0</td>\n      <td>\\(\\text{stand}_x - L_{span}\\)</td>\n      <td>\\(\\text{stand}_y\\)</td>\n    </tr>\n    <tr>\n      <td>1</td>\n      <td>\\(\\text{stand}_x - L_{span} - \\Delta L\\)</td>\n      <td>\\(\\text{stand}_y + Y_{span}\\)</td>\n    </tr>\n    <tr>\n      <td>2, 3, 4</td>\n      <td>\\(\\text{stand}_x - L_{span} - \\Delta L - \\delta L\\)</td>\n      <td>\\(\\text{stand}_y + Y_{span}\\)</td>\n    </tr>\n    <tr>\n      <td>5, 6</td>\n      <td>\\(\\text{stand}_x\\)</td>\n      <td>\\(\\text{stand}_y + Y_{span}\\)</td>\n    </tr>\n    <tr>\n      <td>7</td>\n      <td>\\(\\text{stand}_x\\)</td>\n      <td>\\(\\text{stand}_y + Y_{span} + \\Delta Y\\)</td>\n    </tr>\n    <tr>\n      <td>8, 9</td>\n      <td>\\(\\text{stand}_x + L_{span} + \\Delta L + \\delta L\\)</td>\n      <td>\\(\\text{stand}_y + Y_{span} + \\Delta Y\\)</td>\n    </tr>\n    <tr>\n      <td>10</td>\n      <td>\\(\\text{stand}_x + L_{span} + \\Delta L\\)</td>\n      <td>\\(\\text{stand}_y\\)</td>\n    </tr>\n    <tr>\n      <td>11</td>\n      <td>\\(\\text{stand}_x + L_{span}\\)</td>\n      <td>\\(\\text{stand}_y\\)</td>\n    </tr>\n  </tbody>\n</table>\n\n<p>Finally, the “stance-phase” trajectory, or the portion of the gait where the foot is on the ground, is generated following a sinusoidal function connecting the two edges of the swing-phase Bézier curve. The amplitude of this function is a parameter known as \\(\\delta\\), which related to the force of the foot pushing into the ground.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/unitree/trot.png\" alt=\"Description\" /></p>\n<center><h2>Foot trajectory generation showing Bezier control points </h2></center>\n<blockquote>\n\n</blockquote>\n\n<p><br /></p>\n\n<p>My ROS 2 package allows you to set these parameters for both forward (x) and lateral (z) stepping, allowing for different control points depending on which direction you are traveling in. This is important as the leg is less mechanically stable when the hip is extended, so smaller step lengths are required in this scenario.</p>\n\n<p><br /></p>\n\n<h1 id=\"inverse-kinematics\">Inverse Kinematics</h1>\n<p>I created a C++ library to handle the computation of inverse kinematics for the Unitree’s legs. Each leg is comprised of three revolute joints: hip, thigh, and calf. With the coordinate frame I defined (shown below), the hip joint can rotate about the x axis while the thigh and calf joints can rotate about the z axis. Therefore, for any desired foot position within the workspace of the robot, there are two solutions. Only one of these solutions is valid due to the joint limits.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/unitree/go1_axes.png\" alt=\"Description\" /></p>\n<center><h2>Coordinate frames I used for my inverse kinematics</h2></center>\n\n<p><br /></p>\n\n<p>From here, the necessary joint angles \\((\\theta_{hip}, \\theta_{thigh}, \\theta_{calf})\\) to satisfy a \\((x,y,z)\\) foot position in this coordinate system are described below. \\(L\\) is the length of the thigh and calf segments, which is 0.213 m for the Unitree.</p>\n\n\\[\\theta_{hip} = \\arctan\\left(\\frac{z}{y}\\right)\\]\n\n\\[\\theta_{thigh} = \\arccos\\left( \\frac{\\sqrt{x^2 + y^2 + z^2}}{2 L} \\right) + \\arctan\\left(-\\frac{x}{\\sqrt{y^2 + z^2}}\\right)\\]\n\n\\[\\theta_{calf} = \\arcsin\\left( \\frac{-x}{L} - \\sin(\\theta_{thigh}) \\right) - \\theta_{thigh}\\]\n\n<p><br /></p>\n\n<h1 id=\"gait-modulation\">Gait Modulation</h1>\n\n<p>Once a desired foot trajectory is obtained, the next step is to set it with various offsets onto the four different feet. A standard quadruped gait is the “trot”, where the diagonal pairs of legs (front left + back right, front left + back left) move in tandem, 50% out of phase with each other. After using inverse kinematics to get the corresponding joint angles over time for one leg, I copy this trajectory onto the other legs with the appropriate offset to form the trot.</p>\n\n<p><br /></p>\n\n<h1 id=\"low-level-control\">Low Level Control</h1>\n<p>I sent motor controls in a ROS node that published at 200 Hz. In this control loop, I specified the desired position of each of the 12 joints as a function of time. In order to quickly reach these positions with as little error as possible, I had to apply agressive PD constants of \\(K_p = 90\\) and \\(K_d = 5\\).</p>\n\n<p><br /></p>\n\n<p>In order for the trot gait to be properly balanced, the swing and stance time should be evenly split per step. The control points that a leg follows over the course of one step, as well as what this looks like on all four legs after modulation, is shown below.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/unitree/myCurve_Forward.png\" alt=\"Description\" /></p>\n<center><h2>Desired trajectories for the front right foot for the forwards gait. Each point is evenly spaced in time, such that half of the points are in the swing and half are in the stance.</h2></center>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/unitree/ik_solns.png\" alt=\"Description\" /></p>\n<center><h2>Inverse kinematics solutions for the hip and calf joints that satisfy the forward gait shown above. The hip joint stays constant at 0 for this movement. </h2></center>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/unitree/walkforward.gif\" alt=\"Description\" /></p>\n<center><h2>Desired Forward Trot Gait</h2></center>\n\n<p><br /></p>\n\n<!-- ![Description](/assets/images/projects/unitree/walkright.gif)\n<center><h2>Desired Right Trot Gait</h2></center>\n\n<br> -->\n\n<p>Finally, my standard gaits are generated in the forward and right directions. To travel backwards or left, I simply iterate the opposite direction through these trajectories as they are mostly symmetric.</p>\n\n<p><br /></p>\n\n<h1 id=\"additional-work\">Additional Work</h1>\n<p>Alongside fellow students <a href=\"https://ngmor.github.io/\" target=\"_blank\"><u>Nick Morales</u></a>, <a href=\"https://marnonel6.github.io/\" target=\"_blank\"><u>Marno Nel</u></a>, and <a href=\"https://avazahedi.github.io/\" target=\"_blank\"><u>Ava Zahedi</u></a>, I helped to upgrade the internal Jetson Nanos on the Unitree to Ubuntu 22.04, producing what we believe is first instance of this robot running ROS 2 Humble. Nick Morales and I developed an additional <a href=\"https://github.com/katie-hughes/unitree_ros2\" target=\"_blank\"><u>ROS 2 package</u></a> designed to interface with the Unitree’s controls in both high level and low level mode, which formed the foundation of all of our projects involving this robot.</p>\n\n<p><br /></p>\n\n<h1 id=\"future-work\">Future Work</h1>\n<p>Given more time with this project, I would have liked to implement some more complex walking behaviors, such as turning or walking in a circle. I am also interested in implementing more feedback control into my gaits by using the internal IMU (to detect when the robot is off balance, and apply a correction by pushing in the opposite direction) and/or the feet sensors (to more generally detect when to begin the stance portion of the step). This would add further stability to my gait, and in an extreme case could help the robot traverse more uneven ground.</p>\n\n<p><br /></p>\n\n<h1 id=\"more-details\">More Details</h1>\n<p>The video below goes more in depth into the various strategies I employed to get a good walking gait (including some attempts that did not work too well)! \n<br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/Wel9I0XVthw\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<p><br /><br /></p>",
  },
  {
    slug: "jenga",
    title: "Robot Jenga Assistant",
    github: "https://github.com/ME495-EmbeddedSystems/hw3group-jengabells",
    tech: "ROS 2, Computer Vision, MoveIt",
    prev: {"title": "Low Level Quadruped Gait", "href": "/unitree"},
    next: {"title": "Hacking Unitree Cameras", "href": "/cameras"},
    content: "<p>In this project, my group and I created a ROS2 package to turn an Franka Emika Panda 7DOF arm into a Jenga assistant. Our core goal was to have the robot play alongside a human. The user would select a block and partially remove it from the tower. The robot would then detect this block, remove it the rest of the way, and place it on the top of the tower.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/pXBVbCDGRMg\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h3 id=\"computer-vision\">Computer Vision</h3>\n\n<p>My main role in this project was to implement the perception pipeline in order to detect where the Jenga tower and the partially removed pieces are. We used an Intel Realsense D435i camera, which provides an RGB-D image, and placed it directly above the center of the tower, looking down. From this viewpoint, there are three groups of objects that exist at distinct distances from the camera: first, the top of the tower; second, any partially removed pieces; and finally, the table.</p>\n\n<p><br /></p>\n\n<p>Upon startup, the CV node performs a scan through the depth frame to locate the top of the tower and the table. Then, it repeatedly scans between these two locations to search for pieces to pull. When one is found, the node broadcasts the location of its centroid with respect to the camera, so that the movement node can start planning to grab the piece. The transformation between camera frame and robot frame is handled by a separate calibration run using April Tags.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/jenga/scanning_cropped.gif\" alt=\"Description\" /></p>\n<center><h2>Early work scanning to detect the top of the tower, a piece, and the table within a square region surrounding the tower. </h2></center>\n\n<!-- <br>\n\n![Description](/assets/images/projects/jenga/contours2.png)\n<center><h2>Detecting a piece using the depth frame information. The large blue box desginates the border, anything outside of that boundary is disregarded. The green outlines are contours of large area at this particular \"slice\" of the depth frame. I choose the largest contour as the piece. The red point is the centroid of this largest contour, and where the arm will grab. </h2></center> -->\n\n<p><br /></p>\n\n<p>The vision node also computes the orientation of the top of the tower on its initial scan. This is necessary so that the pulled pieces can be placed in the correct orientation. When it locates the top of the tower in the depth frame, it applies Canny edge detection and Hough lines on the corresponding portion of the RGB image to determine the angle of the pieces.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/jenga/edges.png\" alt=\"Description\" /></p>\n<center><h2>Detecting the orientation of the tower top</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"motion\">Motion</h3>\n\n<p>The block’s starting location is computed during the CV scans, and the desired ending locations are precomputed based on the initial height/orientation of the tower and the width of the pieces (so as to ensure that the 3 pieces placed per layer are adjacent). We followed a motion plan that first orients the end effector to the piece, then moves in a cartesian path to grab it and pull it slowly straight backwards. Then, we raise the piece up, orient it to the correct ending location, place it slightly offset from the top of the tower (so that the grippers don’t push any other pieces on the level), and gently push it in using the tip of the grippers. All of the trajectories were planned and executed using a custom API we wrote for MoveIt2.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/jenga/fullmotion_2x.gif\" alt=\"Description\" /></p>\n<center><h2>A full turn (2x speed)</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"extra-features\">Extra Features</h3>\n\n<p>We added a feature to “poke” out a block from the side of the tower, using a poker we created wth a flexible silicone tip. This allows the arm to complete an entire turn without any human interaction with the tower. However, the functionality is still very limited as we chose the location of the block to poke ahead of time. Given more time with this project, it would be interesting to set up another camera to the side of the tower to detect pieces to poke automatically.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/jenga/poke_2x.gif\" alt=\"Description\" /></p>\n<center><h2>\"Poke\" feature (2x speed)</h2></center>\n\n<p><br /></p>\n\n<p>The last feature we added was a command to knock over the tower!</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/jenga/destroy_2x.gif\" alt=\"Description\" /></p>\n<center><h2>Destroying the tower in a fit of rage<br />(2x speed)</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"acknowledgements\">Acknowledgements</h3>\n<p>Thanks to my amazing group members: Alyssa Chen, <a href=\"https://lizmetzger.github.io/portfolio/\" target=\"_blank\"><u>Liz Metzger</u></a>, and <a href=\"https://hang-yin.github.io/portfolio/\" target=\"_blank\"><u>Hang Yin</u></a>!</p>\n\n<p><br /><br /></p>\n\n<!-- <div class=\"embed-container\">\n    <center>\n        <iframe\n            src=\"https://www.youtube.com/embed/pXBVbCDGRMg\"\n            width=\"700\"\n            height=\"480\"\n            frameborder=\"0\"\n            allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div> -->",
  },
  {
    slug: "cameras",
    title: "Hacking Unitree Cameras",
    github: "https://github.com/katie-hughes/UnitreecameraSDK",
    tech: "Unitree, strace, GDB",
    prev: {"title": "Robot Jenga Assistant", "href": "/jenga"},
    next: {"title": "Intern at Boston Dynamics", "href": "/stretch"},
    content: "<p>This post (still in progress) details efforts to completely eliminate the use of the UnitreeCameraSDK to stream from the onboard USB cameras on the Unitree Go1 robot. The goal was to completely replace the Jetson Nanos on the robot with fresh copies that don’t contain any Unitree software. This was complicated by the fact that the onboard cameras are locked until the UnitreeCameraSDK gets run, and this SDK is closed source.</p>\n\n<p><br /></p>\n\n<p>I was able to pinpoint the exact syscall at which the cameras are enabled through the UnitreeCameraSDK source code using <code class=\"language-plaintext highlighter-rouge\">strace</code> and <code class=\"language-plaintext highlighter-rouge\">gdb</code>. It is an <code class=\"language-plaintext highlighter-rouge\">ioctl</code> call of the following format:</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>ioctl(5, UVCIOC_CTRL_QUERY, &amp;query)\n</code></pre></div></div>\n<ul>\n  <li><code class=\"language-plaintext highlighter-rouge\">5</code> is a file descriptor referring to <code class=\"language-plaintext highlighter-rouge\">/dev/video0</code>, the streaming device about to be unlocked</li>\n  <li><code class=\"language-plaintext highlighter-rouge\">UVCIOC_CTRL_QUERY</code> queries and sets various control parameters of UVC compliant USB video devices</li>\n  <li><code class=\"language-plaintext highlighter-rouge\">query</code> is a struct of type <code class=\"language-plaintext highlighter-rouge\">uvc_xu_control_query</code>, defined in <code class=\"language-plaintext highlighter-rouge\">/usr/include/linux/uvcvideo.h</code>. I found the fields of this struct to be:\n    <div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>query.unit = 3\nquery.selector = 5\nquery.query = 1\nquery.size = 64\n</code></pre></div>    </div>\n  </li>\n</ul>\n\n<p>This syscall happens after a long stream of <code class=\"language-plaintext highlighter-rouge\">UVIOC_CTRL_QUERY</code> that sets camera parameters. These are likely to be vendor specific and it is unclear specifically which of the proceeding queries are necessary for unlocking.</p>\n\n<p><br /></p>\n\n<p>I wanted to create a simple C script that would perform the appropriate syscalls to unlock the cameras without the use of the UnitreeCameraSDK, but was spending too much time on this and needed to focus on other aspects of my final project using this robot. I currently have a <a href=\"https://github.com/katie-hughes/UnitreecameraSDK\" target=\"_blank\"><u>simple script</u></a> that relies on their camera SDK, and will unlock the cameras by instantiating a camera object and promptly segfaulting the program (more info below). After this, you can stream from the cameras using native Linux tools like <code class=\"language-plaintext highlighter-rouge\">ffmpeg</code> or ROS packages like <code class=\"language-plaintext highlighter-rouge\">usb_cam</code> (work in progress on these steps for ROS 2 <a href=\"https://github.com/katie-hughes/unitree_stream_camera\" target=\"_blank\"><u>here</u></a>).</p>\n\n<p><br /></p>\n\n<p>I believe that completely eliminating the UnitreeCameraSDK from the Unitree Go1 allows for easier use of their onboard cameras and promotes open source development! If you have questions, ideas, or additional work that would contribute to this effort, please feel free to reach out to me.</p>\n\n<h2 id=\"details-to-replicate\">Details to replicate</h2>\n<p>First, connect to a Jetson Nano on the Go1. Make sure that you can see USB cameras via <code class=\"language-plaintext highlighter-rouge\">lsusb</code> and video devices with <code class=\"language-plaintext highlighter-rouge\">ls /dev/video*</code>. My standard way of testing the cameras was through the linux <code class=\"language-plaintext highlighter-rouge\">ffmpeg</code> command on <code class=\"language-plaintext highlighter-rouge\">/dev/video0</code> (the same will hold for <code class=\"language-plaintext highlighter-rouge\">/dev/video1</code>).</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>$ ffmpeg -i /dev/video0 output0.mp4\n</code></pre></div></div>\n<p>If the cameras are “locked”, this command will hang, and when you <code class=\"language-plaintext highlighter-rouge\">CTRL-C</code> you will see the following error message with no data being encoded. Any other attempts to read from the cameras will similarly fail with no data being encoded.</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>could not find codec parameters for stream 0 (Video: mjpeg, none(bt470bg/unknown/unknown), 1856s800): unspecified pixel format\n</code></pre></div></div>\n\n<p>If the cameras are “unlocked”, <code class=\"language-plaintext highlighter-rouge\">ffmpeg</code> will start streaming data.</p>\n\n<h2 id=\"autostart\">Autostart</h2>\n\n<p>The first thing was determining exactly what was enabling the cameras via the <code class=\"language-plaintext highlighter-rouge\">Unitree/autostart</code> folder. If you disable this entire folder on a Jetson Nano by renaming it something else, completely power the dog off and on again, the cameras will be locked. The same thing will happen if you put a completely fresh Jetson Nano into the main board of the dog.</p>\n\n<p><br /></p>\n\n<p>If you allow autostarting, then kill the camera processes manually and run the same command, the cameras are unlocked. Note that if you don’t kill the camera processes, <code class=\"language-plaintext highlighter-rouge\">ffmpeg</code> will fail because the video devices are occupied.</p>\n\n<p><br /></p>\n\n<p>Next, I renamed only <code class=\"language-plaintext highlighter-rouge\">Unitree/autostart/camerarosnode</code> and performed another hard poweroff. The cameras were locked, indicating that whatever was enabling the cameras was instantiated there. This pushed me to investigate the <code class=\"language-plaintext highlighter-rouge\">UnitreeCameraSDK</code> outside of the context of ROS, since one of the first thing that node does is create a <code class=\"language-plaintext highlighter-rouge\">UnitreeCam</code> object.</p>\n\n<h2 id=\"unitreecamerasdk\">UnitreeCameraSDK</h2>\n\n<p>All of this further investigation was done with the <code class=\"language-plaintext highlighter-rouge\">Unitree/autostart</code> folder completely disabled. Upon boot, the cameras are locked. If you run any of the example scripts from <code class=\"language-plaintext highlighter-rouge\">UnitreeCameraSDK</code> (say <code class=\"language-plaintext highlighter-rouge\">example_getRawFrame</code>), and exit them cleanly (by pressing <code class=\"language-plaintext highlighter-rouge\">ESC</code>), the cameras will stay locked. If you exit abruptly, with <code class=\"language-plaintext highlighter-rouge\">CTRL-C</code> or by killing the process through a terminal, the cameras will be unlocked.</p>\n\n<p><br /></p>\n\n<p>This indicated to me that something in the <code class=\"language-plaintext highlighter-rouge\">UnitreeCam</code> object constructor was setting appropriate camera parameters and something in the destructor was un-setting them. When the destructor gets called, it prints out:</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>“Unitree camera resource has been released”\n</code></pre></div></div>\n<p>which occurs after the camera parameters have been un-set.</p>\n\n<p><br /></p>\n\n<p>I created two incredibly simple C++ functions to test this hypothesis. The first (below) results in device <code class=\"language-plaintext highlighter-rouge\">/dev/video0</code> being locked as the destructor is able to get called.</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>int main{\n\tUnitreeCamera cam(0);\n\treturn 1;\n}\n</code></pre></div></div>\n<p>The following unlocks <code class=\"language-plaintext highlighter-rouge\">/dev/video0</code> by segfaulting!</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>int main{\n\tUnitreeCamera cam(0);\n\tabort();\n\treturn 1;\n}\n</code></pre></div></div>\n<p>Equivalent functions can be used to unlock <code class=\"language-plaintext highlighter-rouge\">/dev/video1</code> by instantiating <code class=\"language-plaintext highlighter-rouge\">UnitreeCamera cam(1)</code>.</p>\n\n<p><br /></p>\n\n<p>With an incredibly minimal program for testing, it was time to do a deep dive into what was happening in the instantiation.</p>\n\n<h2 id=\"strace-and-gdb\">strace and GDB</h2>\n\n<p><code class=\"language-plaintext highlighter-rouge\">strace</code> is a way of tracing system calls of a running process to the Linux kernel. I obtained <code class=\"language-plaintext highlighter-rouge\">strace</code>s of the locking and unlocking code above. To replicate this yourself, you can clone <a href=\"https://github.com/katie-hughes/UnitreecameraSDK\" target=\"_blank\"><u>my fork of the UnitreeCameraSDK</u></a>. Once you have built the project, navigate to  <code class=\"language-plaintext highlighter-rouge\">UnitreeCameraSDK/bins</code> and you can run:</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>$ strace -f -v -s 1000 -o strace_locking.txt ./lock_camera0\n$ strace -f -v -s 1000 -o strace_unlocking.txt ./unlock_camera0\n</code></pre></div></div>\n<p>Make sure the camera in question is locked before running these, so that you can actually track the syscalls that unlock it! If it is unlocked, you can lock it using the <code class=\"language-plaintext highlighter-rouge\">./lock_cameraX</code> executable.</p>\n\n<p><br /></p>\n\n<p>I first wanted to see what was being called in the locking code that <em>wasn’t</em> being called in the unlock code. Using vscode’s compare files was really useful for me here. Unfortunately, it was difficult to parse by hand, with the trace from the unlock code at around 4100 syscalls and the locking code at around 4700 syscalls.</p>\n\n<p><br /></p>\n\n<p>I next went into <code class=\"language-plaintext highlighter-rouge\">gdb</code> to step through line by line to try to figure out which syscall actually enabled the cameras. From an alternative test ran with my advisor Matthew Elwin, we discovered that attempts to read from a locked camera using pure Linux syscalls in C hung on an <code class=\"language-plaintext highlighter-rouge\">ioctl(VIDIOC_DQBUF)</code>(<a href=\"https://github.com/m-elwin/v4l2cap\" target=\"_blank\"><u>source code for this test here</u></a>). We figured <code class=\"language-plaintext highlighter-rouge\">ioctl</code>’s were a good starting point to try to narrow down the source of the instantiation as they manipulate device parameters, and we saw a good number of them in the <code class=\"language-plaintext highlighter-rouge\">strace</code>s.</p>\n\n<p><br /></p>\n\n<p>To pinpoint the <code class=\"language-plaintext highlighter-rouge\">ioctl</code> at which the camera got unlocked, I performed the following procedure. First, I wanted to know how many <code class=\"language-plaintext highlighter-rouge\">ioctl</code>s <code class=\"language-plaintext highlighter-rouge\">gdb</code> encountered while executing this program.</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>$ ./lock_camera0          # ensure camera is locked before starting\n$ gdb unlock_camera0      # start gdb\n$ b ioctl                 # set a breakpoint on ioctl, should return id 1\n$ ignore 1 1000000        # ignore next [very large number] crossings of breakpoint \n$ r                       # program should complete since the ignore limit was so high\n$ info b 1                # should tell you how many ioctl's it hit\n</code></pre></div></div>\n<p>Next I performed a binary search to figure out the exact <code class=\"language-plaintext highlighter-rouge\">ioctl</code> the cameras get enabled on. I could then coordinate this with the list of <code class=\"language-plaintext highlighter-rouge\">ioctl</code>’s I obtained from <code class=\"language-plaintext highlighter-rouge\">strace</code> to see the arguments more clearly.</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>$ ./lock_camera0          \n$ gdb unlock_camera0      \n$ b ioctl                 \n$ ignore 1 ${total_ioctls/2}        \n$ r                                     # should stop on middle ioctl\n$ info b 1                              \n$ q                                     # quit gdb\n$ ffmpeg -i /dev/video0 out0.mp4        # test if cameras unlocked\n</code></pre></div></div>\n<p>Depending on whether the camera is locked or unlocked, you can repeat this process again but change the number of times the breakpoint is ignored to eventually zero in on the exact <code class=\"language-plaintext highlighter-rouge\">ioctl</code>. In my case, the cameras were enabled on the 177th out of 363 <code class=\"language-plaintext highlighter-rouge\">ioctl</code>’s in the unlock code. This was the same number of ioctl’s in my <code class=\"language-plaintext highlighter-rouge\">strace</code>, so I was able to pinpoint it in context. It happens at the end of a very long string of <code class=\"language-plaintext highlighter-rouge\">UVCIOC_CTRL_QUERY</code>s:</p>\n\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>...\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250a08) = 0\n13956 nanosleep({tv_sec=0, tv_nsec=1000000}, NULL) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250990) = 0\n13956 nanosleep({tv_sec=0, tv_nsec=1000000}, NULL) = 0\n13956 ioctl(5, UVCIOC_CTRL_QUERY, 0x7fe3250990) = 0                     # Camera enabled here!!!\n13956 close(5)                          = 0\n...\n</code></pre></div></div>\n\n<p>Now that I had found the ioctl that enabled the cameras, I needed to figure out what data was in the address at the third argument. This involved some more reading into how <code class=\"language-plaintext highlighter-rouge\">ioctl</code> and <code class=\"language-plaintext highlighter-rouge\">UVIOC_CTRL_QUERY</code> work. The third argument is a pointer to <code class=\"language-plaintext highlighter-rouge\">uvc_xu_control_query</code>, defined in <code class=\"language-plaintext highlighter-rouge\">/usr/include/linux/uvcvideo.h</code>. On arm64, the registers <code class=\"language-plaintext highlighter-rouge\">x0</code>, <code class=\"language-plaintext highlighter-rouge\">x1</code>, and <code class=\"language-plaintext highlighter-rouge\">x2</code> are supposed to contain the first, second, and third arguments of the syscall. Thus, the contents of the struct can be printed out with</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>print (struct uvc_xu_control_query) *$x2\n</code></pre></div></div>\n<p>From this, I see that the fields are:</p>\n<div class=\"language-plaintext highlighter-rouge\"><div class=\"highlight\"><pre class=\"highlight\"><code>query.unit = 3\nquery.selector = 5    \nquery.query = 1       # corresponds to UVC_SET_CUR in /usr/include/linux/usb/video.h\nquery.size = 64 \n</code></pre></div></div>\n\n<p>I tried adding a query with this information to the C video streaming code, but this did not enable the cameras. It is likely that there are a series of <code class=\"language-plaintext highlighter-rouge\">UVCIOC_CTRL_QUERY</code>s that are necessary to set the appropriate camera parameters. Since there are so many of these queries, it is hard for me to go by them through hand to understand what is actually important.</p>\n\n<h2 id=\"reposfiles\">Repos/Files</h2>\n<ul>\n  <li><a href=\"https://github.com/katie-hughes/UnitreecameraSDK\" target=\"_blank\"><u>My fork of UnitreeCameraSDK that contains unlocking functions</u></a></li>\n  <li><a href=\"https://github.com/katie-hughes/unitree_stream_camera\" target=\"_blank\"><u>Unfinished work to stream from the Unitree Cameras using ROS 2 once they are unlocked</u></a></li>\n  <li><a href=\"https://github.com/m-elwin/v4l2cap\" target=\"_blank\"><u>Simple C test for video streaming</u></a></li>\n  <li><a href=\"https://drive.google.com/file/d/1kcybdqVsj0G1lniKjM4sCn2EE6nMHtH5/view?usp=sharing\" target=\"_blank\"><u>My strace of locking the camera</u></a></li>\n  <li><a href=\"https://drive.google.com/file/d/1AdRUHZacvCNBwOMfbNIdE-DbEMU-RLoX/view?usp=sharing\" target=\"_blank\"><u>My strace of unlocking the camera</u></a></li>\n</ul>\n\n<h2 id=\"acknowledgements\">Acknowledgements</h2>\n<p>Thanks to Matthew Elwin for all the help and Linux expertise he provided for this project.\n<br /><br /></p>",
  },
  {
    slug: "stretch",
    title: "Intern at Boston Dynamics",
    github: "https://bostondynamics.com/products/stretch/",
    tech: "C++, Git",
    prev: {"title": "Hacking Unitree Cameras", "href": "/cameras"},
    next: {"title": "EKF SLAM on a Turtlebot3", "href": "/slam"},
    content: "<p>\nFrom June - September 2023, I worked as a software robotics intern for Stretch, Boston Dynamics' warehouse robot. Stretch is a large mobile manipulator currently used for unloading boxes from trucks -- a strenuous and repetitive task for workers. I was a part of the autonomous capabilities team and created new behaviors for Stretch that focused on improved operator driving of the robot. My additions to the code base have been included in the latest software release of Stretch.\n</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/stretch/stretch_and_conveyor.jpg\" alt=\"Description\" /></p>\n<center><h2>Stretch in a truck unload environnment</h2></center>\n\n<p><br /></p>\n\n<p>\nIn June, I had the opportunity to visit customer sites at \n<a href=\"https://www.nfiindustries.com/about-nfi/news/nfi-deploys-boston-dynamics-stretch-robot-in-10-million-deal/\" target=\"_blank\"><u>NFI</u></a> and \n<a href=\"https://innovation.maersk.com/innovations/stretch-robot\" target=\"_blank\"><u>Maersk</u></a> in Savannah, Georgia.\nThere, I was able to get feedback from field operators about pain points when using the robot. Having this perspective was very valuable throughout the rest of my summer!\n</p>\n\n<p><br /></p>\n\n<p>\nI gained a lot of experience this summer about working with a large team as well as programming with a massive, constantly changing code base. \n</p>\n\n<p><br /><br /></p>\n\n<!-- <div class=\"embed-container\">\n    <center>\n        <iframe\n            src=\"https://www.youtube.com/embed/pXBVbCDGRMg\"\n            width=\"700\"\n            height=\"480\"\n            frameborder=\"0\"\n            allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div> -->",
  },
  {
    slug: "slam",
    title: "EKF SLAM on a Turtlebot3",
    github: "https://github.com/katie-hughes/ekf-slam-turtlebot",
    tech: "ROS 2, C++, SLAM",
    prev: {"title": "Intern at Boston Dynamics", "href": "/stretch"},
    next: {"title": "EMG Powered Gripper", "href": "/gripper"},
    content: "<p>In this project, I implemented extended Kalman filter SLAM from scratch on a Turtlebot3.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/XY5Pn1EOWlA\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<p>The video above displays my full algorithm working on a real robot. The upper left corner shows my best estimates for the robot position according to odometry only (blue) and EKF SLAM (green). The SLAM estimate is significantly more accurate to the real robot position as factors like noise and wheel slippage do not get incorporated into odometry. Additionally, the green obstacles represent the location of the cardboard cylinders according to SLAM. The aqua obstacles display the intermediate results of my circle fitting algorithm on the lidar data, which then gets incorporated into SLAM updates. Parts of the surrounding walls get marked as obstacles as the surface is not completely flat. The robot was moved using commands to <code class=\"language-plaintext highlighter-rouge\">teleop_keyboard</code> in the <code class=\"language-plaintext highlighter-rouge\">turtlebot3_teleop</code> package.</p>\n\n<p><br /></p>\n\n<h1 id=\"low-level-control\">Low Level Control</h1>\n\n<p>I created a C++ library to handle 2D transformation matrix math and the forward and inverse kinematics of a differential drive robot. This assists with converting a desired robot velocity (specified by the <code class=\"language-plaintext highlighter-rouge\">cmd_vel</code> topic) into wheel commands, as well as converting updates to encoder readings into a new robot position via odometry.</p>\n\n<p><br /></p>\n\n<h1 id=\"localization-and-mapping\">Localization and Mapping</h1>\n\n<p>I performed online extended Kalman filter SLAM with discrete features. This keeps track of a robot state in 2D (\\(x, y, \\theta\\)) and \\(n\\) map locations, which are represented as cylinders centered at some (\\(m_{xi}, m_{yi}\\)). More details of the implementation are described <a href=\"https://nu-msr.github.io/navigation_site/lectures/slam/slam.pdf\" target=\"_blank\"><u>here</u></a>. On each iteration, I make a prediction of the new robot state and covariance based on odometry estimates. Then, for each obstacle measurement I see, I update my predicition of the map, robot state, and robot covariance. This is able to significantly outperform odometry alone in both simulation and real life.</p>\n\n<p><br /></p>\n\n<h1 id=\"perception-pipeline\">Perception Pipeline</h1>\n\n<p>First, I performed usupervised clustering of lidar data. This groups together lidar points that are within a certain threshold of each other.</p>\n\n<p><br /></p>\n\n<p>Next, I performed circle regression and circle classification on these clusters. This computes <a href=\"https://projecteuclid.org/journals/electronic-journal-of-statistics/volume-3/issue-none/Error-analysis-for-circle-fitting-algorithms/10.1214/09-EJS419.full\" target=\"_blank\"><u>the center and radius of a circle in 2D</u></a>, and determines whether it should be considered as a circle by both radius filtering and <a href=\"https://ieeexplore.ieee.org/document/1570721\" target=\"_blank\"><u>Inscribed Angle Variance</u></a>.</p>\n\n<p><br /></p>\n\n<p>Finally, I performed data association. This determines whether a detected circle should be classified as a new map object, or should be associated with an obstacle that has already been seen. To accomplish this, I calculate the Mahalanobis distance from the robot to each of the previously initialized obstaces and find the minimum. If this minimum is greater than some threshold, then it is a new obstacle, otherwise it belongs to the object with the minimum Mahalanobis distance.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/VRk0lqxZyvg\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<p>The above video shows my full SLAM algorithm working in simulation. Again, the blue robot represents the odometry estimate and the green robot/obstacles represent the SLAM estimates. The red robot and obstacles represent the simulated “true” locations. Over time, the SLAM robot sticks with the location of the simulated robot over the odometry robot.</p>\n\n<p><br /><br /></p>",
  },
  {
    slug: "gripper",
    title: "EMG Powered Gripper",
    github: "https://github.com/katie-hughes/emgripper/tree/main/software/apps/gripper",
    tech: "Microcontrollers, C",
    prev: {"title": "EKF SLAM on a Turtlebot3", "href": "/slam"},
    next: {"title": "Technician at CERN", "href": "/atlas"},
    content: "<p>For this project, my group and I created a mechanical gripper powered by muscle signals to mirror the opening and closing of a user's hand.</p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/ZksJ5fwqcOY\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h3 id=\"creating-the-gripper\">Creating the Gripper</h3>\n\n<p>Our device was built around the micro:bit board which uses a NRF52833 microcontroller. It takes two analog inputs: an EMG signal from the user’s arm, which determines whether the person is flexing, and a force sensitive resistor (FSR) on the inside pad of the gripper, which signals when the grippers are  holding an object. It controls a servo motor driver through I2C, which in turn controls the servo motor attached to the gripper via PWM signals.</p>\n\n<p><br /></p>\n\n<h3 id=\"device-logic\">Device Logic</h3>\n\n<p>When the user flexes and the signal from the EMG goes high, a signal is sent to the servo to close the grippers. If the FSR ever goes high during this action, this overpowers the EMG signal and tells the grippers to stop closing. Finally, if there is no EMG signal, the grippers will open. When put all together, this creates a smooth opening and closing motion that mimics the user’s hand.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/gripper/GripperDiagram.png\" alt=\"Description\" /></p>\n<center><h2>Sensors and actuators for the gripper</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"using-the-gripper-as-an-end-effector\">Using the Gripper as an End Effector</h3>\n\n<p>We collaborated with another team of students to merge our final projects. This group created a 2DOF arm that is powered by an IMU. The IMU is worn on the wrist, and when the user tilts their arm, the mechanical arm will mimic the motion. We attached our gripper as an end effector to their arm. Then, the user can wear both the IMU band and the muscle sensor for even more control, even being able to complete simple pick-and-place tasks with the arm. </p>\n\n<p><br /></p>\n\n<div class=\"embed-container\">\n    <center>\n        <iframe src=\"https://www.youtube.com/embed/1Chs_TWT1KQ\" width=\"700\" height=\"480\" frameborder=\"0\" allowfullscreen=\"\">\n        </iframe>\n    </center>\n  </div>\n\n<p><br /></p>\n\n<h3 id=\"links\">Links</h3>\n<p><a href=\"https://github.com/katie-hughes/emgripper/tree/main/software/apps/gripper\" target=\"_blank\"><u>Gripper Code</u></a> (also included as title link)</p>\n\n<p><a href=\"https://github.com/hang-yin/IMUnipulator\" target=\"_blank\"><u>IMU Manipulator Code</u></a></p>\n\n<p><a href=\"https://www.mccormick.northwestern.edu/computer-science/news-events/news/articles/2022/microprocessor-system-design-students-demo-final-projects.html\" target=\"_blank\"><u>\"Microprocessor System Design Students Demo Final Projects\" Article</u></a></p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/gripper/group2.jpg\" alt=\"Description\" /></p>\n<center><h2>EMG Gripper + IMU Manipulator teams on presentation day!</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"acknowledgements\">Acknowledgements</h3>\n<p>Thanks to my amazing group members, <a href=\"https://oubrejames.github.io/\" target=\"_blank\"><u>James Oubre</u></a> and <a href=\"https://www.daviddorf.com/\" target=\"_blank\"><u>David Dorf</u></a>, as well as the IMU Manipulator team: <a href=\"https://ngmor.github.io/\" target=\"_blank\"><u>Nick Morales</u></a>, <a href=\"https://hang-yin.github.io/portfolio/\" target=\"_blank\"><u>Hang Yin</u></a>, and Felipe Jannarone!</p>\n\n<p><br /><br /></p>",
  },
  {
    slug: "atlas",
    title: "Technician at CERN",
    github: "https://hep.uchicago.edu/atlas/",
    tech: "Particle Physics, Electronics",
    prev: {"title": "EMG Powered Gripper", "href": "/gripper"},
    next: {"title": "Mobile Manipulator Simulation", "href": "/youbot"},
    content: "<p>From June 2021 to July 2022, I worked as a technician for the ATLAS experiment at CERN in Geneva, Switzerland.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/atlas/atlas3.jpeg\" alt=\"Description\" /></p>\n<center><h2>Hanging out in the detector!</h2></center>\n<blockquote>\n\n</blockquote>\n\n<p><br /></p>\n\n<h3 id=\"cis-calibration\">CIS Calibration</h3>\n\n<p>My main role was as an expert for the Charge Injection System for the ATLAS Tile Calorimeter. The Tile Calorimeter is a subsystem of the ATLAS detector that functions to measure the energy of the particles created in LHC collisions. The Charge Injection System (CIS) is one of three levels of calibration that this complex system undergoes in order to ensure that this energy reconstruction is accurate. CIS calibration sends a pulse of a known charge to the readout electronics and measures the response, and occurs for all modules in the detector a few times per week. Even if the detector is not on, monitoring the status of each module's CIS constants over time can help determine the health of the detector and indicate if electronics need maintenance. My coworker and I performed database updates of the CIS calibration constants around once per month, and presented on any unusual behavior.</p>\n<p><br /></p>\n\n<h3 id=\"maintenance-work\">Maintenance Work</h3>\n<p>I also helped with upgrades to the ATLAS Tile Calorimeter during Long Shutdown 2 (LS2) of the LHC. Primarily, I was responsible for building, testing, and installing over 250 isolation valves onto the cooling system that runs throughout the detector. This is so that the cooling to each of the ~250 modules in the Tile Calorimeter can be shut off if a leak occurs -- before this, a leak in one module provoked insufficient cooling to the surrounding 8-12 modules. Physically mounting all of these was tricky, as in some areas space was extremely limited. Additionally, I assisted the regular maintenance team with replacing the occasional faulty electronics inside Tile Calorimeter modules.</p>\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/atlas/maintenance.jpeg\" alt=\"Description\" /></p>\n<center><h2>Replacing electronics inside of a module</h2></center>\n<blockquote>\n\n</blockquote>\n\n<p><img src=\"/assets/images/projects/atlas/ladder.png\" alt=\"Description\" /></p>\n<center><h2>Some maintenance spots were hard to reach!</h2></center>\n<blockquote>\n\n</blockquote>\n\n<p><img src=\"/assets/images/projects/atlas/installedvalves.jpeg\" alt=\"Description\" /></p>\n<center><h2>Sample of isolation valves I installed. They are the pairs of silver \"boxes\" mounted on top of the blue modules.</h2></center>\n<blockquote>\n\n</blockquote>\n\n<p>Attached are some summary presentations my coworker, Dawit Belayneh, and I made about our work to the UChicago ATLAS team.</p>\n\n<p><a href=\"https://docs.google.com/presentation/d/1KG-vU5p2iVeGRHYYdBSn_MqylwNp2AhV/edit?usp=sharing&amp;ouid=110933387574406954246&amp;rtpof=true&amp;sd=true\" target=\"_blank\"><u>September 2021 Update</u></a></p>\n\n<p><a href=\"https://docs.google.com/presentation/d/1X2jx2RNSCy_hQYj35MIYKBGnvX9UXA3Y/edit?usp=sharing&amp;ouid=110933387574406954246&amp;rtpof=true&amp;sd=true\" target=\"_blank\"><u>January 2022 Update</u></a></p>\n\n<p><a href=\"https://docs.google.com/presentation/d/17dBq0sbyTBsduz2wV9CnEpBhFkzoGstn/edit?usp=sharing&amp;ouid=110933387574406954246&amp;rtpof=true&amp;sd=true\" target=\"_blank\"><u>June 2022 Update</u></a></p>\n\n<p><br /><br /></p>",
  },
  {
    slug: "youbot",
    title: "Mobile Manipulator Simulation",
    github: "https://github.com/katie-hughes/youbot",
    tech: "YouBot, CoppeliaSim, PI Control",
    prev: {"title": "Technician at CERN", "href": "/atlas"},
    next: {"title": "Plinko Simulation", "href": "/plinko"},
    content: "<p>As a capstone for my course on robotic manipulation, I created a package to direct a Kuka YouBot to pick up and move a block in CoppeliaSim.</p>\n\n<p><br /></p>\n\n<h3 id=\"trajectory-generation\">Trajectory Generation</h3>\n\n<p>I divided the desired trajectory into 8 segments. First, I needed to have the starting and ending position of the cube in the world frame. I also defined a standoff position that was slightly above the cube which has the grippers at a 45 degree angle to the ground. Each trajectory segment was computed using the\n<a href=\" https://github.com/NxRLab/ModernRobotics\" target=\"_blank\"><u>Modern Robotics code library.</u></a></p>\n\n<ol>\n  <li>\n    <p> Move from the start position to the standoff position above the cube start location </p>\n  </li>\n  <li>\n    <p> Move straight down in the z direction in preparation to grasp the cube </p>\n  </li>\n  <li>\n    <p> Grasp the cube </p>\n  </li>\n  <li>\n    <p> Move straight up, returning to the standoff position </p>\n  </li>\n  <li>\n    <p> Move to the standoff position corresponding to the cube's final location </p>\n  </li>\n  <li>\n    <p> Move straight down in the z direction in preparation to release the cube </p>\n  </li>\n  <li>\n    <p> Release the cube </p>\n  </li>\n  <li>\n    <p> Move straight up, returning to the final standoff position </p>\n  </li>\n</ol>\n\n<p><img src=\"/assets/images/projects/youbot/milestone2.gif\" alt=\"Description\" /></p>\n<center><h2>Testing my desired trajectory of the end effector</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"motion-and-feedback-control\">Motion and Feedback Control</h3>\n<p>Once the desired trajectory was generated, I created another function to follow the trajectory using PI control. I compare the actual end effector position to the desired end effector position, and calculate a commanded end effector twist that is a function of the PI controller constants. This controls the wheels of the robot as well as the joints of the arm.</p>\n\n<p><br /></p>\n\n<p>The best behavior (shown below) used a proportional gain of 2 and an integral gain of 0.5.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/youbot/best.gif\" alt=\"Description\" /></p>\n<center><h2>The simulation in action!</h2></center>\n\n<p><br /><br /></p>",
  },
  {
    slug: "plinko",
    title: "Plinko Simulation",
    github: "https://colab.research.google.com/drive/1JsxN1utSVTtoQlTNm5JeNeB9-wt4vswf?usp=sharing",
    tech: "Dynamics, Simulation, Python",
    prev: {"title": "Mobile Manipulator Simulation", "href": "/youbot"},
    next: {"title": "Robot Pen Thief", "href": "/pen"},
    content: "<p>For my final project for ME314: Machine Dynamics, I simulated the game plinko from scratch. A plinko chip (represented as a square) falls under gravity through a series of plinko pegs (also represented by squares). The chip experiences elastic collisions with the pegs as it falls, and is subject to friction as it moves across the board.</p>\n\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/plinko/cropped.gif\" alt=\"Description\" /></p>\n<center><h2>The simulation in action!</h2></center>\n\n<p><br /></p>\n\n<h3 id=\"euler-lagrange-equations\">Euler Lagrange Equations</h3>\n\n<p>To simulate this system, I kept track of 3 state variables representing the position and orientation of the plinko chip: x, y, and theta. I then generated and solved the Euler Lagrange equations using SymPy to get descriptions of the motion. These equations incorporated the rotational energy of the chip as it spun as well as the forces of friction and gravity.</p>\n\n<p><br /></p>\n\n<h3 id=\"collisions\">Collisions</h3>\n\n<p>What made this project complicated was simulating the huge number of possible collisions, and calculating the respective impact update equations. These update the velocities of each of my state variables (x, y, and theta) during the collision using the fact that the Hamiltonian of the system stays conserved, as well as that the change in momentum is perpendicular to the contact surface.</p>\n\n<p><br /></p>\n\n<p>As a baseline, I had 16 impact conditions that corresponded to each corner of the chip hitting the 4 bounding walls of the plinko board. For each peg that I added to the system, I needed to add 32 impact conditions and 32 corresponding impact update equations. These correspond to each of the 4 corners of the peg colliding with each of the 4 sides of the chip (16), plus each of the 4 corners of the chip colliding with each of the 4 sides of the peg (another 16). After testing my code extensively with only one peg, I abstracted peg creation into a loop so I could add as many as I liked. My final simulation contained 5 rows of pegs, which corresponds to 496 possible impacts!</p>\n\n<p><br /><br /></p>",
  },
  {
    slug: "pen",
    title: "Robot Pen Thief",
    github: "https://github.com/katie-hughes/PenChallenge",
    tech: "Computer Vision, Python",
    prev: {"title": "Plinko Simulation", "href": "/plinko"},
    next: null,
    content: "<p>\nAs a part of my orientation before beginning classes at Northwestern, I particpated in some coding challenges. The goal of this specific project was to use a PincherX 100 robot to automatically grab a pen. To do this, I used sensor data from an Intel Realsense D435i camera and processed it in OpenCV. Since the pen I was using was purple, I performed color masking on the RGB data to create a contour of the pen. Once I located the center of the pen, I examined the depth map data from the Realsense to determine the pen's physical location in the camera frame.</p>\n<p><br /></p>\n\n<!-- ![Description](/assets/images/projects/pen/pentrack1.gif)\n<center><h2>Gif1</h2></center> -->\n\n<p><img src=\"/assets/images/projects/pen/pentrack2.gif\" alt=\"Description\" /></p>\n<center><h2>My pen tracking algorithm relies on color masking in OpenCV</h2></center>\n\n<!-- \n![Description](/assets/images/projects/pen/pentrack3.gif)\n<center><h2>Gif3</h2></center> -->\n\n<p>Once the location of the pen had been confirmed, the next step was to move the robot to that location and grab it. The first step in this procedure was to apply a transformation between the camera frame and the robot frame, which I achieved via a calibration run for a set camera and robot position. I then used the InterbotixManipulatorXS Python package to command the arm to the desired end effector position of the pen location. The gripper will grasp the pen, return to the home position, and drop it.</p>\n<p><br /></p>\n\n<p><img src=\"/assets/images/projects/pen/grab.gif\" alt=\"Description\" /></p>\n<center><h2>Grabbing the pen!</h2></center>\n\n<!-- <br><br> -->",
  },
];

export function getProjectBySlug(slug) {
  return projectPages.find((p) => p.slug === slug);
}
