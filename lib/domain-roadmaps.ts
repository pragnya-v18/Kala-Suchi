export type RoadmapStageDetail = {
  id: string
  step: number
  title: string
  status: 'completed' | 'in-progress' | 'upcoming'
  duration: string
  objective: string
  skills: string[]
  whyItMatters: string
  expectedOutcome: string
  nextAction: {
    title: string
    estimatedTime: string
    impact: 'High' | 'Critical' | 'Medium'
    reason: string
  }
  milestones: {
    title: string
    desc: string
    done: boolean
  }[]
}

export type DomainRoadmapSet = {
  domainKey: string
  domainTitle: string
  defaultRole: string
  stages: RoadmapStageDetail[]
  preparationOrder: string[]
  essentialSkills: string[]
  recommendedCertifications: string[]
}

export const domainRoadmaps: Record<string, DomainRoadmapSet> = {
  vlsi: {
    domainKey: 'vlsi',
    domainTitle: 'VLSI & Semiconductor Design',
    defaultRole: 'VLSI Design / ASIC Verification Engineer',
    preparationOrder: ['Digital Design', 'Verilog / SystemVerilog', 'FPGA Prototyping', 'Static Timing Analysis (STA)', 'ASIC / Physical Design Flow'],
    essentialSkills: ['Digital Logic Design', 'Verilog / SystemVerilog', 'UVM Verification', 'STA & Timing Closure', 'CMOS & Circuit Design', 'Cadence / Synopsys Tools'],
    recommendedCertifications: ['Cadence Certified Digital Design Specialist', 'Arm Accredited Engineer', 'Synopsys EDA Fundamentals'],
    stages: [
      {
        id: 'vlsi-foundations',
        step: 1,
        title: 'Stage 1: Digital Electronics & CMOS Logic',
        status: 'completed',
        duration: '4–6 Weeks',
        objective: 'Master Boolean algebra, combinational & sequential circuit design, and CMOS characteristics.',
        skills: ['Boolean Logic & Karnaugh Maps', 'Flip-Flops, Registers & Counters', 'Finite State Machines (Mealy & Moore)', 'CMOS Inverter Characteristics', 'Propagation Delay & Setup/Hold Times'],
        whyItMatters: 'Every semiconductor interview begins with fundamentals: timing diagrams, FSMs, and transistor-level CMOS behavior.',
        expectedOutcome: 'Able to design and analyze synchronous digital systems and calculate critical path delays accurately.',
        nextAction: {
          title: 'Design 4-State Mealy FSM with Setup/Hold Timing Analysis',
          estimatedTime: '3 Hours',
          impact: 'High',
          reason: 'Core topic in semiconductor technical screening rounds (Qualcomm, Texas Instruments, Intel).',
        },
        milestones: [
          { title: 'Master Combinational Circuit Synthesis', desc: 'Design multiplexers, adders, and ALUs from gate-level schematics.', done: true },
          { title: 'Analyze Synchronous Sequential Circuits', desc: 'Solve setup and hold time margin violations on complex register paths.', done: true },
          { title: 'Model CMOS Transistor Pull-Up/Pull-Down Logic', desc: 'Build complex logic gates using dual NMOS/PMOS networks.', done: true },
        ],
      },
      {
        id: 'vlsi-hdl',
        step: 2,
        title: 'Stage 2: Verilog & SystemVerilog RTL Design',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Write synthesizable RTL code and modular verification testbenches in Verilog and SystemVerilog.',
        skills: ['Synthesizable Verilog HDL', 'Blocking vs Non-Blocking Assignments', 'Parameterized Modules & Hierarchies', 'SystemVerilog Assertions (SVA)', 'Constrained Random Verification Basics'],
        whyItMatters: 'Over 90% of VLSI design and verification roles require flawless SystemVerilog RTL coding under strict clocking constraints.',
        expectedOutcome: 'Capable of writing clean, synthesizable RTL for complex controllers, FIFO buffers, and UART protocols.',
        nextAction: {
          title: 'Implement Synchronous Dual-Clock FIFO with Gray Coding',
          estimatedTime: '4.5 Hours',
          impact: 'Critical',
          reason: 'The most commonly asked hardware design problem across semiconductor interviews.',
        },
        milestones: [
          { title: 'Write Synthesizable RTL Modules', desc: 'Code shift registers, barrel shifters, and memory controllers.', done: true },
          { title: 'Design Self-Checking Testbenches', desc: 'Build automated verification testbenches with assertions.', done: false },
          { title: 'Simulate in ModelSim / EDA Playground', desc: 'Inspect waveform timing glitches and clock edge synchronizations.', done: false },
        ],
      },
      {
        id: 'vlsi-fpga',
        step: 3,
        title: 'Stage 3: FPGA Prototyping & Architecture',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Target Xilinx/Intel FPGAs, write timing constraints (XDC/SDC), and prototype hardware accelerators.',
        skills: ['Xilinx Vivado / Intel Quartus', 'FPGA Architecture (LUTs, DSP slices, BRAM)', 'Timing Constraints (SDC)', 'Hardware Hardware-in-the-Loop Testing', 'AXI Bus Protocols'],
        whyItMatters: 'Demonstrating working hardware on a physical FPGA board dramatically sets you apart from simulation-only candidates.',
        expectedOutcome: 'A functioning FPGA project running on physical hardware with hardware-verified clock constraints.',
        nextAction: {
          title: 'Implement RISC-V Core or Neural Accelerator on FPGA',
          estimatedTime: '6 Hours',
          impact: 'High',
          reason: 'Serves as your flagship hardware portfolio project.',
        },
        milestones: [
          { title: 'Synthesize & Route on Xilinx Artix/Zynq', desc: 'Resolve placement and routing DRC warnings in Vivado.', done: false },
          { title: 'Verify AXI4-Lite Peripheral Interfacing', desc: 'Bridge custom hardware logic with memory mapped registers.', done: false },
          { title: 'Document Resource Utilization & Power Reports', desc: 'Optimize LUT, FF, and DSP usage for low-power targets.', done: false },
        ],
      },
      {
        id: 'vlsi-sta',
        step: 4,
        title: 'Stage 4: Static Timing Analysis (STA) & Physical Design',
        status: 'upcoming',
        duration: '5–7 Weeks',
        objective: 'Master timing closure, clock tree synthesis (CTS), crosstalk, and the standard ASIC physical design flow.',
        skills: ['PrimeTime / OpenSTA', 'Setup, Hold, Skew & Jitter calculations', 'Clock Domain Crossing (CDC)', 'Floorplanning, Placement & Routing', 'Design Rule Checking (DRC / LVS)'],
        whyItMatters: 'STA is the definitive filter question in ASIC product company interviews (Nvidia, Qualcomm, AMD).',
        expectedOutcome: 'Able to diagnose timing violations, fix setup/hold slacks, and explain standard cell ASIC flows.',
        nextAction: {
          title: 'Perform Timing Constraint Analysis on a Pipelined Multiplier',
          estimatedTime: '3.5 Hours',
          impact: 'High',
          reason: 'Solidifies timing closure principles required for physical design roles.',
        },
        milestones: [
          { title: 'Calculate Multi-Cycle & False Paths', desc: 'Define accurate SDC constraints for complex clock relationships.', done: false },
          { title: 'Resolve CDC Meta-Stability with Synchronizers', desc: 'Implement 2-FF and FIFO synchronizers for asynchronous domains.', done: false },
          { title: 'Run Open-Source ASIC Flow (OpenLane / SkyWater 130nm)', desc: 'Generate GDSII from RTL using open EDA tools.', done: false },
        ],
      },
      {
        id: 'vlsi-internship',
        step: 5,
        title: 'Stage 5: Semiconductor Pipeline & Core Outreach',
        status: 'upcoming',
        duration: '4–8 Weeks',
        objective: 'Target semiconductor giants and fabless startups with verified RTL/FPGA project repositories.',
        skills: ['Hardware Resume Structuring', 'Technical Problem Walkthroughs on Whiteboard', 'Verilog Live Coding Under Pressure', 'Domain Outreach to Hardware Managers'],
        whyItMatters: 'Semiconductor recruitment relies heavily on verified project depth and clean schematic explanation ability.',
        expectedOutcome: '15+ applications to semiconductor firms, securing invitations for hardware technical loops.',
        nextAction: {
          title: 'Publish GitHub Portfolio with Verilog Waveforms and Synthesis Schematics',
          estimatedTime: '2 Hours',
          impact: 'High',
          reason: 'Provides proof of synthesizable design competence to engineering recruiters.',
        },
        milestones: [
          { title: 'Format Hardware ATS Resume', desc: 'Highlight FPGA boards, clock frequencies, and synthesis tools used.', done: false },
          { title: 'Log 15 Core Applications in Kanban Tracker', desc: 'Target Texas Instruments, Qualcomm, Nvidia, MediaTek, AMD.', done: false },
          { title: 'Complete 3 Mock Hardware Screening Rounds', desc: 'Practice transistor and timing diagram whiteboard questions.', done: false },
        ],
      },
      {
        id: 'vlsi-placement',
        step: 6,
        title: 'Stage 6: Placement Preparation & Offer Launch',
        status: 'upcoming',
        duration: '3–5 Weeks',
        objective: 'Ace core semiconductor interview panels and negotiate high-impact VLSI roles.',
        skills: ['STAR Behavioral Framework', 'Hardware Trade-Off Defense (PPA: Power, Performance, Area)', 'Salary Negotiation for Core Hardware'],
        whyItMatters: 'Explaining PPA design trade-offs articulately turns technical candidates into selected hires.',
        expectedOutcome: 'Signed placement offer letter for an ASIC, VLSI, or FPGA Engineering role.',
        nextAction: {
          title: 'Conduct Mock Panel Interview with AI Mentor Kala',
          estimatedTime: '1 Hour',
          impact: 'High',
          reason: 'Simulates technical panel questions on CDC and power dissipation.',
        },
        milestones: [
          { title: 'Prepare 5 Hardware STAR Stories', desc: 'Detail timing debugs, synthesis bottlenecks, and lab verification fixes.', done: false },
          { title: 'Complete Comprehensive Mock Technical Loop', desc: 'Simulate full technical and HR assessment with AI mentor.', done: false },
          { title: 'Sign Placement Offer & Review Onboarding Terms', desc: 'Evaluate compensation package and career trajectory.', done: false },
        ],
      },
    ],
  },

  embedded: {
    domainKey: 'embedded',
    domainTitle: 'Embedded Systems & IoT Engineering',
    defaultRole: 'Embedded Software / Firmware Engineer',
    preparationOrder: ['C / Embedded C', 'Microcontroller Architecture (ARM Cortex-M)', 'Communication Protocols (UART / SPI / I2C)', 'Real-Time Operating Systems (FreeRTOS)', 'Device Drivers & Hardware Interfacing'],
    essentialSkills: ['Embedded C / C++', 'ARM Cortex-M (STM32)', 'UART, SPI, I2C, CAN Bus', 'FreeRTOS & Multi-Threading', 'GPIO, Timers, Interrupts (ISR)', 'Debugging (GDB, Oscilloscopes, Logic Analyzers)'],
    recommendedCertifications: ['Arm Accredited Engineer', 'Embedded Linux Development (Linux Foundation)', 'STM32 Microcontroller Specialization'],
    stages: [
      {
        id: 'emb-foundations',
        step: 1,
        title: 'Stage 1: Low-Level C & Bitwise Architecture',
        status: 'completed',
        duration: '4–6 Weeks',
        objective: 'Master C pointers, memory layouts, register manipulation, and bitwise operations.',
        skills: ['Pointers, Function Pointers & Void Pointers', 'Bitwise Operators & Masking', 'Volatile & Const Keywords', 'Memory Segments (Stack, Heap, BSS, Data)', 'Structures & Bit-Fields'],
        whyItMatters: 'Embedded software runs bare-metal without OS safety nets; memory awareness and bit-level accuracy are mandatory.',
        expectedOutcome: 'Able to write safe, modular C code for direct hardware memory manipulation.',
        nextAction: {
          title: 'Implement Custom Ring Buffer (Circular FIFO) in C',
          estimatedTime: '2.5 Hours',
          impact: 'High',
          reason: 'Fundamental data structure used in all embedded communication drivers.',
        },
        milestones: [
          { title: 'Master Pointer Arithmetic & Memory Allocation', desc: 'Avoid memory leaks and dangling pointers in embedded contexts.', done: true },
          { title: 'Write Hardware Register Bit Manipulation Macros', desc: 'Create set, clear, and toggle macros for 32-bit registers.', done: true },
          { title: 'Build CLI Memory Inspector Utility', desc: 'Examine raw byte memory layouts and endianness.', done: true },
        ],
      },
      {
        id: 'emb-mcu',
        step: 2,
        title: 'Stage 2: ARM Cortex-M Architecture & Peripherals',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Program STM32 / ARM Cortex microcontrollers using bare-metal register programming and HAL.',
        skills: ['ARM Cortex-M Architecture & NVIC', 'GPIO Configuration & Interrupts (EXTI)', 'Hardware Timers, PWM & Input Capture', 'Analog to Digital Converters (ADC/DMA)', 'Low Power Sleep Modes'],
        whyItMatters: 'ARM microcontrollers power 80%+ of automotive, medical, and consumer IoT devices.',
        expectedOutcome: 'Confident in writing interrupt-driven peripheral drivers from hardware datasheets.',
        nextAction: {
          title: 'Configure DMA-Driven ADC Sampling with Timer Triggers on STM32',
          estimatedTime: '4 Hours',
          impact: 'Critical',
          reason: 'Demonstrates understanding of zero-CPU overhead hardware offloading.',
        },
        milestones: [
          { title: 'Configure Bare-Metal GPIO & External Interrupts', desc: 'Handle hardware button debouncing in non-blocking ISRs.', done: true },
          { title: 'Generate PWM Signals for Motor Control', desc: 'Use hardware timers to modulate frequency and duty cycle.', done: false },
          { title: 'Implement DMA Transfers for Memory Buffer Storage', desc: 'Eliminate CPU blocking during high-speed peripheral transfers.', done: false },
        ],
      },
      {
        id: 'emb-protocols',
        step: 3,
        title: 'Stage 3: Communication Protocols & Sensor Interfacing',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Interface sensors and displays using UART, SPI, I2C, and automotive CAN protocols.',
        skills: ['UART (Serial Comms, Baud Rates)', 'SPI (Full-Duplex High Speed)', 'I2C (Addressing, Clock Stretching, Pull-ups)', 'CAN Bus (Automotive Standard)', 'Logic Analyzer Debugging'],
        whyItMatters: 'Hardware components communicate via serial protocols; debugging timing glitches with logic analyzers is a daily responsibility.',
        expectedOutcome: 'A complete embedded subsystem communicating with multiple digital sensors (IMU, Temperature, OLED).',
        nextAction: {
          title: 'Write I2C Device Driver for MPU6050 Accelerometer from Datasheet',
          estimatedTime: '5 Hours',
          impact: 'High',
          reason: 'Proves capability to read hardware datasheets and write clean drivers.',
        },
        milestones: [
          { title: 'Implement Packetized UART Protocol with Checksums', desc: 'Send telemetry data with error detection.', done: false },
          { title: 'Write SPI Flash Memory Driver', desc: 'Read and write raw sectors on external SPI memory chips.', done: false },
          { title: 'Analyze Protocol Signals with Logic Analyzer', desc: 'Decode I2C ack/nack and SPI clock polarity (CPOL/CPHA) issues.', done: false },
        ],
      },
      {
        id: 'emb-rtos',
        step: 4,
        title: 'Stage 4: Real-Time Operating Systems (FreeRTOS)',
        status: 'upcoming',
        duration: '5–7 Weeks',
        objective: 'Master task scheduling, semaphores, mutexes, message queues, and memory management in FreeRTOS.',
        skills: ['FreeRTOS Kernel Architecture', 'Preemptive vs Cooperative Scheduling', 'Task Synchronization (Mutexes, Semaphores)', 'Inter-Task Communication (Queues)', 'Priority Inversion & Deadlock Prevention'],
        whyItMatters: 'Complex embedded systems require deterministic scheduling to guarantee safety-critical response times.',
        expectedOutcome: 'A multi-threaded embedded application managing sensor acquisition, display, and wireless transmission deterministically.',
        nextAction: {
          title: 'Implement Multi-Task Sensor Monitoring System with FreeRTOS Queues',
          estimatedTime: '4 Hours',
          impact: 'High',
          reason: 'Standard architectural pattern tested in embedded software interviews.',
        },
        milestones: [
          { title: 'Create Deterministic Task Schedules', desc: 'Configure task priorities and stack sizes safely.', done: false },
          { title: 'Prevent Priority Inversion with Mutexes', desc: 'Protect shared hardware peripherals with priority inheritance.', done: false },
          { title: 'Implement Event-Driven ISR to Task Offloading', desc: 'Use binary semaphores and task notifications in ISRs.', done: false },
        ],
      },
      {
        id: 'emb-pipeline',
        step: 5,
        title: 'Stage 5: Firmware Pipeline & Hardware Sprints',
        status: 'upcoming',
        duration: '4–8 Weeks',
        objective: 'Target automotive, IoT, and aerospace companies with GitHub repositories containing clean firmware and video demos.',
        skills: ['Firmware Documentation & Schematics', 'Technical Code Walkthroughs', 'ATS Embedded Resume Tuning', 'Direct Outreach to Firmware Leads'],
        whyItMatters: 'Videos showing physical hardware working in tandem with clean C code generate instant credibility.',
        expectedOutcome: '15+ applications to embedded engineering teams with scheduled technical discussions.',
        nextAction: {
          title: 'Record 2-Minute Demo Video of Hardware Project and Link in README',
          estimatedTime: '2 Hours',
          impact: 'High',
          reason: 'Increases portfolio view duration by 4x for technical recruiters.',
        },
        milestones: [
          { title: 'Format Embedded ATS Resume', desc: 'List exact MCUs, protocols, and RTOS versions.', done: false },
          { title: 'Log 15 Applications in Internship Tracker', desc: 'Target Bosch, Texas Instruments, Continental, NXP, Qualcomm.', done: false },
          { title: 'Complete 3 Mock Embedded Interviews', desc: 'Practice pointer manipulation and hardware debugging questions.', done: false },
        ],
      },
      {
        id: 'emb-placement',
        step: 6,
        title: 'Stage 6: Technical Panels & Offer Launch',
        status: 'upcoming',
        duration: '3–5 Weeks',
        objective: 'Ace system debugging and architecture interviews, securing full-time embedded engineering offers.',
        skills: ['STAR Behavioral Framework', 'Hardware Debugging Scenarios', 'Compensation & Equipment Package Evaluation'],
        whyItMatters: 'Demonstrating calm, systematic hardware debugging turns complex interviews into offers.',
        expectedOutcome: 'Signed placement offer for Embedded Software Engineer or Firmware Developer.',
        nextAction: {
          title: 'Conduct Mock Firmware Interview with AI Mentor Kala',
          estimatedTime: '1 Hour',
          impact: 'High',
          reason: 'Refines explanation of race conditions and ISR latency.',
        },
        milestones: [
          { title: 'Prepare 5 Firmware Debug Stories', desc: 'Explain how you resolved memory corruption or timing glitches.', done: false },
          { title: 'Complete Full Technical Loop Simulation', desc: 'Practice live C coding and hardware troubleshooting.', done: false },
          { title: 'Sign Placement Offer & Finalize Onboarding', desc: 'Verify role scope and hardware lab resources.', done: false },
        ],
      },
    ],
  },

  robotics: {
    domainKey: 'robotics',
    domainTitle: 'Robotics & Autonomous Systems',
    defaultRole: 'Robotics Software / Automation Engineer',
    preparationOrder: ['C++ & Python for Robotics', 'Linear Algebra & Kinematics', 'ROS / ROS2 Framework', 'Sensors & Perception (LiDAR, Camera)', 'Control Systems & Path Planning (SLAM)'],
    essentialSkills: ['C++17 / Python', 'ROS2 & Navigation2 (Nav2)', 'Gazebo Simulation', 'Kinematics & Dynamics', 'SLAM & Sensor Fusion', 'Control Systems (PID, MPC)'],
    recommendedCertifications: ['ROS2 Basics Developer Certificate', 'Nvidia Jetson AI Specialist', 'MathWorks Certified MATLAB Associate'],
    stages: [
      {
        id: 'rob-foundations',
        step: 1,
        title: 'Stage 1: Mathematics & Modern C++ for Robotics',
        status: 'completed',
        duration: '4–6 Weeks',
        objective: 'Master 3D geometry transformations, linear algebra, and object-oriented C++ for real-time systems.',
        skills: ['Linear Algebra (Rotation Matrices, Quaternions)', 'Coordinate Frame Transformations', 'Forward & Inverse Kinematics Basics', 'Modern C++ (Smart Pointers, Threads, Eigen Library)'],
        whyItMatters: 'Every robot movement relies on transformation matrices; efficient C++ ensures millisecond control loop execution.',
        expectedOutcome: 'Able to compute 3D spatial transformations and write high-performance C++ code using the Eigen matrix library.',
        nextAction: {
          title: 'Implement 6-DOF Robot Arm Forward Kinematics using DH Parameters in C++',
          estimatedTime: '3.5 Hours',
          impact: 'High',
          reason: 'Core requirement in robotics motion control interviews.',
        },
        milestones: [
          { title: 'Master Quaternion Rotations in 3D Space', desc: 'Avoid gimbal lock in orientation math.', done: true },
          { title: 'Implement Denavit-Hartenberg (DH) Matrix Chain', desc: 'Calculate end-effector position from joint angles.', done: true },
          { title: 'Build C++ Kinematics Simulation Script', desc: 'Verify transformation accuracy against analytical models.', done: true },
        ],
      },
      {
        id: 'rob-ros',
        step: 2,
        title: 'Stage 2: ROS2 Framework & Gazebo Simulation',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Build modular robotics applications using ROS2 nodes, topics, services, actions, and Gazebo 3D simulation.',
        skills: ['ROS2 (Humble / Iron)', 'Publisher / Subscriber & Client / Service', 'Custom ROS2 Messages & Actions', 'URDF & Xacro Robot Modeling', 'Gazebo Simulation Physics'],
        whyItMatters: 'ROS2 is the universal industry standard software middleware for commercial robotics companies.',
        expectedOutcome: 'A complete virtual robot model simulated in Gazebo with sensor plugins and teleoperation control.',
        nextAction: {
          title: 'Build Custom 2-Wheeled Differential Drive Robot in URDF & Gazebo',
          estimatedTime: '5 Hours',
          impact: 'Critical',
          reason: 'Serves as the foundation for autonomous navigation and SLAM.',
        },
        milestones: [
          { title: 'Create Multi-Node ROS2 C++ Package', desc: 'Implement asynchronous communication pipelines.', done: true },
          { title: 'Model Robot in URDF/Xacro', desc: 'Define visual, collision, and inertial properties accurately.', done: false },
          { title: 'Spawn in Gazebo with Physics Engine', desc: 'Simulate friction, gravity, and motor velocity control.', done: false },
        ],
      },
      {
        id: 'rob-sensors',
        step: 3,
        title: 'Stage 3: Sensor Fusion & Perception',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Process LiDAR point clouds, camera feeds, and IMU data using OpenCV and Point Cloud Library (PCL).',
        skills: ['LiDAR Point Cloud Processing (PCL)', 'OpenCV Computer Vision (Object Detection)', 'Extended Kalman Filter (EKF) Localization', 'robot_localization ROS2 Package', 'Camera Calibration & Depth Sensing'],
        whyItMatters: 'Robots must perceive dynamic environments reliably to navigate without collisions.',
        expectedOutcome: 'A robot capable of fusing wheel odometry, IMU, and 2D/3D LiDAR to estimate its position in real time.',
        nextAction: {
          title: 'Configure EKF Node Fusing Wheel Odometry and IMU Data in ROS2',
          estimatedTime: '4.5 Hours',
          impact: 'High',
          reason: 'Critical milestone for robust robot state estimation.',
        },
        milestones: [
          { title: 'Process PointCloud2 Data in C++', desc: 'Filter noise and extract obstacle bounding boxes.', done: false },
          { title: 'Implement AprilTag / ArUco Visual Marker Tracking', desc: 'Estimate 6-DOF camera pose relative to objects.', done: false },
          { title: 'Tune EKF Covariance Matrices', desc: 'Minimize drift over long navigation runs.', done: false },
        ],
      },
      {
        id: 'rob-nav',
        step: 4,
        title: 'Stage 4: SLAM, Path Planning & Control Systems',
        status: 'upcoming',
        duration: '5–7 Weeks',
        objective: 'Map unknown environments using SLAM and execute autonomous path planning using Nav2 and PID/MPC controllers.',
        skills: ['SLAM Toolbox & Cartographer', 'Nav2 (Navigation 2 Stack)', 'Global & Local Path Planning (A*, DWA, TEB)', 'PID & Model Predictive Control (MPC)', 'Costmap Configuration & Recovery Behaviors'],
        whyItMatters: 'Autonomous navigation is the core functionality required for warehouse robots, drones, and self-driving vehicles.',
        expectedOutcome: 'An autonomous mobile robot navigating complex obstacle courses to goal destinations in simulation or hardware.',
        nextAction: {
          title: 'Configure and Tune Nav2 Stack for Autonomous Goal Navigation in Gazebo',
          estimatedTime: '5 Hours',
          impact: 'High',
          reason: 'Flagship capstone project tested in robotics engineering interviews.',
        },
        milestones: [
          { title: 'Generate 2D Occupancy Grid Map with SLAM', desc: 'Drive robot and save 2D grid map of simulated environment.', done: false },
          { title: 'Tune Costmap Inflation and Footprint Parameters', desc: 'Ensure safe obstacle clearance during navigation.', done: false },
          { title: 'Implement Trajectory Tracker Controller (MPC/TEB)', desc: 'Smooth velocity transitions without oscillation.', done: false },
        ],
      },
      {
        id: 'rob-pipeline',
        step: 5,
        title: 'Stage 5: Robotics Portfolio & Application Sprints',
        status: 'upcoming',
        duration: '4–8 Weeks',
        objective: 'Package simulation and hardware videos on YouTube/GitHub and target automation and defense robotics firms.',
        skills: ['Robotics Portfolio Video Editing', 'GitHub ROS2 Package Documentation', 'ATS Resume Optimization', 'Targeted Outreach to Robotics Leads'],
        whyItMatters: 'Robotics hiring teams need to see live movement and mapping; videos are 10x more effective than code alone.',
        expectedOutcome: '15+ applications to robotics companies with verified project demonstration links.',
        nextAction: {
          title: 'Publish High-Quality Demo Video of Gazebo Autonomous Navigation',
          estimatedTime: '2 Hours',
          impact: 'High',
          reason: 'Showcases end-to-end robotics software engineering competence.',
        },
        milestones: [
          { title: 'Format Robotics ATS Resume', desc: 'Highlight ROS2, kinematics, sensors, and simulation physics.', done: false },
          { title: 'Log 15 Applications in Internship Tracker', desc: 'Target Boston Dynamics, ABB, KUKA, GreyOrange, Fanuc, Drone firms.', done: false },
          { title: 'Complete 3 Mock Robotics Interviews', desc: 'Practice coordinate frames and path planning algorithms.', done: false },
        ],
      },
      {
        id: 'rob-placement',
        step: 6,
        title: 'Stage 6: Technical Panels & Offer Launch',
        status: 'upcoming',
        duration: '3–5 Weeks',
        objective: 'Ace robotics panel presentations and secure offers as Robotics Software Engineer or Autonomous Systems Engineer.',
        skills: ['STAR Behavioral Framework', 'Architecture Defense (Perception vs Planning trade-offs)', 'Compensation Package Evaluation'],
        whyItMatters: 'Articulating system architecture trade-offs establishes you as a mature robotics engineer.',
        expectedOutcome: 'Signed placement offer letter for Robotics or Automation Engineer.',
        nextAction: {
          title: 'Conduct Mock Robotics Defense Interview with AI Mentor Kala',
          estimatedTime: '1 Hour',
          impact: 'High',
          reason: 'Practices answering failure mode and safety recovery questions.',
        },
        milestones: [
          { title: 'Prepare 5 Robotics Technical Challenge Stories', desc: 'Detail sensor noise debugs, localization loss, and latency fixes.', done: false },
          { title: 'Complete Comprehensive Mock Robotics Loop', desc: 'Simulate full technical and design interview.', done: false },
          { title: 'Sign Placement Offer & Review Terms', desc: 'Finalize compensation and start date milestones.', done: false },
        ],
      },
    ],
  },

  software: {
    domainKey: 'software',
    domainTitle: 'Software Engineering & Cloud Systems',
    defaultRole: 'Full-Stack / Backend Software Engineer',
    preparationOrder: ['Programming Foundations', 'DSA & OOP', 'Full-Stack / API Projects', 'Databases & System Design', 'DevOps & Cloud Deployment'],
    essentialSkills: ['Python / TypeScript / Java', 'Data Structures & Algorithms', 'REST / GraphQL APIs', 'PostgreSQL & Redis', 'System Design & Scalability', 'Docker & CI/CD'],
    recommendedCertifications: ['AWS Certified Solutions Architect', 'Meta Front-End / Back-End Developer', 'Google Cloud Associate Cloud Engineer'],
    stages: [
      {
        id: 'swe-foundations',
        step: 1,
        title: 'Stage 1: Programming Foundations & Clean Code',
        status: 'completed',
        duration: '4–6 Weeks',
        objective: 'Master syntax, computational logic, data structures, and modular design.',
        skills: ['Python / TypeScript Core Syntax', 'Control Flow & Loops', 'Functions & Modular Architecture', 'Basic Data Structures (Lists, Dicts, HashMaps)', 'Git & GitHub Basics'],
        whyItMatters: 'Clean algorithmic coding is the primary filter in campus placement coding assessments.',
        expectedOutcome: 'Able to solve beginner-level algorithmic problems and write modular scripts confidently.',
        nextAction: {
          title: 'Complete Python / Java Fundamentals & Logic Exercises',
          estimatedTime: '3 Hours',
          impact: 'High',
          reason: 'Required baseline for Data Structures & Algorithms.',
        },
        milestones: [
          { title: 'Master Core Language Syntax', desc: 'Write clean code using conditionals, loops, and functions.', done: true },
          { title: 'Solve 25+ Algorithmic Exercises', desc: 'Solve exercises on LeetCode with optimal runtime.', done: true },
          { title: 'Build a Modular CLI Application', desc: 'Develop a command-line tool with robust error handling.', done: true },
        ],
      },
      {
        id: 'swe-dsa',
        step: 2,
        title: 'Stage 2: Data Structures & Algorithms (DSA)',
        status: 'in-progress',
        duration: '6–8 Weeks',
        objective: 'Master DSA patterns to crack timed Online Assessments (OA) and technical screening rounds.',
        skills: ['Arrays, Strings & Two-Pointer Patterns', 'Linked Lists, Stacks & Queues', 'Trees, BST & Graph Traversals (BFS/DFS)', 'Dynamic Programming & Recursion', 'Big-O Time & Space Complexity'],
        whyItMatters: 'Over 85% of tech company recruitment tests DSA problem-solving speed and accuracy.',
        expectedOutcome: 'Comfortable solving LeetCode Medium problems within 25–30 minutes with optimal complexity.',
        nextAction: {
          title: 'Solve 15 Classic Binary Tree & Graph Problems',
          estimatedTime: '4 Hours',
          impact: 'Critical',
          reason: 'Core topic in Tier-1 technical coding rounds.',
        },
        milestones: [
          { title: 'Solve 50+ Curated LeetCode DSA Problems', desc: 'Focus on Arrays, Strings, and Hash Maps.', done: true },
          { title: 'Implement Tree Traversals & Graph BFS/DFS', desc: 'Code algorithms from scratch without libraries.', done: false },
          { title: 'Pass 3 Mock Timed Coding Assessments', desc: 'Simulate 60-minute online coding rounds.', done: false },
        ],
      },
      {
        id: 'swe-projects',
        step: 3,
        title: 'Stage 3: Full-Stack & Production Projects',
        status: 'in-progress',
        duration: '6–10 Weeks',
        objective: 'Architect and deploy production-grade software applications with databases and authentication.',
        skills: ['Next.js / React / FastAPI', 'REST API Design & JWT Auth', 'PostgreSQL & Prisma / SQLAlchemy', 'Docker Containerization', 'Cloud Deployment on AWS/Vercel'],
        whyItMatters: 'Deployed live links and clean GitHub repositories prove you can build production-ready systems.',
        expectedOutcome: '2–3 deployed full-stack applications with live URLs and GitHub repositories.',
        nextAction: {
          title: 'Build & Deploy Full-Stack Application with Docker and PostgreSQL',
          estimatedTime: '6 Hours',
          impact: 'High',
          reason: 'Acts as your flagship resume project.',
        },
        milestones: [
          { title: 'Architect Full-Stack System with Database', desc: 'Build an end-to-end app with schemas and auth.', done: false },
          { title: 'Deploy to Cloud with Automated CI/CD', desc: 'Containerize with Docker and configure GitHub Actions.', done: false },
          { title: 'Write Clean README & Architecture Docs', desc: 'Document system architecture and API specs.', done: false },
        ],
      },
      {
        id: 'swe-sysdesign',
        step: 4,
        title: 'Stage 4: Industry Certifications & System Design',
        status: 'upcoming',
        duration: '4–6 Weeks',
        objective: 'Validate cloud knowledge and master foundational high-level system design principles.',
        skills: ['AWS / GCP Core Services', 'Scalability & Load Balancing', 'Database Caching (Redis) & Indexing', 'Asynchronous Queues (Kafka/RabbitMQ)', 'Microservices Architecture'],
        whyItMatters: 'System design knowledge is crucial for high-package Tier-1 software engineering interviews.',
        expectedOutcome: 'Earn a verified cloud certificate and diagram distributed systems like URL shorteners and rate limiters.',
        nextAction: {
          title: 'Review AWS Solutions Architect Practice Questions',
          estimatedTime: '3 Hours',
          impact: 'High',
          reason: 'Solidifies cloud knowledge and strengthens resume credibility.',
        },
        milestones: [
          { title: 'Complete Cloud Certification Course', desc: 'Score >80% on mock certification exams.', done: false },
          { title: 'Diagram 3 Classic System Design Architectures', desc: 'Design URL Shortener, Notification System, Rate Limiter.', done: false },
          { title: 'Earn Verified Cloud Badge', desc: 'Attach credential to LinkedIn and resume.', done: false },
        ],
      },
      {
        id: 'swe-pipeline',
        step: 5,
        title: 'Stage 5: Internship Pipeline & Application Sprints',
        status: 'upcoming',
        duration: '4–8 Weeks',
        objective: 'Optimize ATS resumes, secure employee referrals, and manage high-volume application pipelines.',
        skills: ['ATS Resume Optimization', 'Cold Outreach & Referrals', 'Online Assessment Time Management', 'Technical Communication'],
        whyItMatters: 'A structured application process converts technical competence into interview calls.',
        expectedOutcome: '20+ tailored applications tracked across Saved → Applied → OA → Interview on Kanban.',
        nextAction: {
          title: 'Send 5 Tailored Cold Outreach Messages with Portfolio Links',
          estimatedTime: '1.5 Hours',
          impact: 'High',
          reason: 'Generates direct interview referrals for active campus drives.',
        },
        milestones: [
          { title: 'Score 85+ on ATS Resume Review', desc: 'Format bullet points with quantifiable impact metrics.', done: false },
          { title: 'Track 15+ Tech Opportunities on Kanban', desc: 'Actively log roles, deadlines, and requirements.', done: false },
          { title: 'Clear 2 Online Assessments (OA)', desc: 'Successfully complete coding assessments on time.', done: false },
        ],
      },
      {
        id: 'swe-placement',
        step: 6,
        title: 'Stage 6: Placement Preparation & Career Launch',
        status: 'upcoming',
        duration: '3–5 Weeks',
        objective: 'Ace behavioral interviews, live coding, and compensation package negotiation.',
        skills: ['Behavioral STAR Method', 'Live Coding Under Pressure', 'System Architecture Defense', 'Compensation Negotiation'],
        whyItMatters: 'Strong behavioral and architectural communication turns final rounds into signed job offers.',
        expectedOutcome: 'Signed placement offer letter for Software Engineer or Backend Engineer.',
        nextAction: {
          title: 'Conduct 1:1 Mock Behavioral Interview with AI Mentor Kala',
          estimatedTime: '1 Hour',
          impact: 'High',
          reason: 'Refines STAR-framework storytelling for managerial rounds.',
        },
        milestones: [
          { title: 'Prepare 5 Impactful STAR Stories', desc: 'Structure technical and leadership narratives.', done: false },
          { title: 'Complete 3 Mock Placement Loops', desc: 'Simulate full technical and HR loops with feedback.', done: false },
          { title: 'Sign Placement Offer & Review Terms', desc: 'Evaluate compensation package and start date.', done: false },
        ],
      },
    ],
  },
}

/**
 * Universal helper that returns a customized roadmap for any selected domain or custom string.
 */
export function getDomainRoadmap(domainInput?: string): DomainRoadmapSet {
  if (!domainInput) return domainRoadmaps.software

  const lower = domainInput.toLowerCase()

  if (lower.includes('vlsi') || lower.includes('semiconductor') || lower.includes('chip') || lower.includes('asic')) {
    return domainRoadmaps.vlsi
  }
  if (lower.includes('embedded') || lower.includes('microcontroller') || lower.includes('firmware') || lower.includes('iot')) {
    return domainRoadmaps.embedded
  }
  if (lower.includes('robot') || lower.includes('autonomous') || lower.includes('mechatronics') || lower.includes('automation')) {
    return domainRoadmaps.robotics
  }

  // Default to Software / Cloud
  return domainRoadmaps.software
}
