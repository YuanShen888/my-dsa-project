export type Project = {
  title: string
  description: string
  image: string
  year: string
  tags: string[]
  link?: string
}

export type Experience = {
  period: string
  role: string
  org: string
  description: string
  tags: string[]
}

export const projects: Project[] = [
  {
    title: '6-Axis Robotic Arm',
    description:
      'A desktop 6-DOF manipulator with inverse-kinematics control, closed-loop stepper drivers, and a custom motion-planning stack. Repeatable to within 0.1 mm for pick-and-place tasks.',
    image: '/projects/robotic-arm.png',
    year: '2025',
    tags: ['ROS 2', 'C++', 'Kinematics', 'PCB Design'],
    link: '#',
  },
  {
    title: 'Autonomous Rover',
    description:
      'An all-terrain exploration rover that maps its surroundings with LIDAR and stereo vision, then navigates autonomously using SLAM and a real-time path planner running on an onboard Jetson.',
    image: '/projects/autonomous-rover.png',
    year: '2024',
    tags: ['SLAM', 'Python', 'LIDAR', 'Jetson'],
    link: '#',
  },
  {
    title: 'Carbon Quadcopter',
    description:
      'A custom carbon-fiber quadcopter with a hand-tuned flight controller, GPS-assisted waypoint following, and a telemetry link for live PID tuning from the ground station.',
    image: '/projects/quadcopter.png',
    year: '2024',
    tags: ['Flight Control', 'PID', 'Embedded C', 'Telemetry'],
    link: '#',
  },
  {
    title: 'Adaptive Gripper',
    description:
      'A tendon-driven robotic gripper with tactile sensing that adapts grip force to fragile objects. Force feedback prevents crushing while maintaining a secure hold.',
    image: '/projects/robotic-gripper.png',
    year: '2023',
    tags: ['Mechatronics', 'Sensors', 'CAD', 'Control'],
    link: '#',
  },
]

export const experience: Experience[] = [
  {
    period: '2023 — Present',
    role: 'Robotics Engineer',
    org: 'Helix Automation',
    description:
      'Design and deploy motion-planning software for industrial manipulators. Lead the integration of perception and control pipelines across a fleet of collaborative robots.',
    tags: ['ROS 2', 'C++', 'Computer Vision', 'Control Systems'],
  },
  {
    period: '2021 — 2023',
    role: 'Embedded Systems Developer',
    org: 'Northshore Robotics Lab',
    description:
      'Built firmware and sensor-fusion stacks for autonomous ground vehicles. Owned the low-level motor control and real-time telemetry systems from prototype to field trials.',
    tags: ['Embedded C', 'RTOS', 'Sensor Fusion', 'PCB Design'],
  },
  {
    period: '2019 — 2021',
    role: 'Mechatronics Researcher',
    org: 'University Robotics Group',
    description:
      'Researched compliant actuation and tactile sensing for dexterous manipulation. Published work on adaptive grasping and mentored undergraduate build teams.',
    tags: ['Mechatronics', 'MATLAB', 'CAD', 'Research'],
  },
]

export const skills: string[] = [
  'ROS 2',
  'C / C++',
  'Python',
  'Embedded Systems',
  'Computer Vision',
  'SLAM',
  'Control Theory',
  'PCB Design',
  'CAD / SolidWorks',
  '3D Printing',
]
