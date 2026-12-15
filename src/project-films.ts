import type { PortfolioLanguage } from './portfolio-types'

export const noPublicDemo = {
  en: 'No public demo linked on this page yet.',
  zh: '本页暂未收录公开演示。'
}

type BilingualText = [en: string, zh: string]

type Film = {
  key: string
  src?: string
  aspectRatio?: number
  title: BilingualText
  caption: BilingualText
}

const filmsByProject: Record<string, Film[]> = {
  'embodied-agent-evaluation': [
    {
      key: 'agent-obstacle-evaluation',
      aspectRatio: 1920 / 540,
      title: ['An obstacle-course evaluation', '障碍场景中的 Agent 评测'],
      caption: [
        'A simulated robot moves among obstacles toward a marked area. The public process sidebar shows model events and checks alongside the third-person view.',
        '仿真机器人在障碍物之间向标记区域移动。第三人称画面旁的公开过程侧栏展示模型事件及检查记录。'
      ]
    },
    {
      key: 'agent-arena-views',
      title: ['HumanoidArena: Walking to a sofa and sitting down', 'HumanoidArena：走到沙发旁坐下'],
      caption: [
        'About 10 seconds in, the simulated robot walks around the boxes, steps between the coffee table and the sofa, turns and sits down. The sidebar shows model events alongside the video.',
        '约第 10 秒起，仿真机器人绕过纸箱，走到茶几与沙发之间，转身坐下。右侧同步显示模型事件。'
      ]
    },
    {
      key: 'agent-kitchen-replay',
      title: ['Kitchen doors and drawers', '厨房门与抽屉的交互回放'],
      caption: [
        'Four LocoManiLab simulation excerpts show attempts to open the refrigerator, oven and kitchen drawer. The side view makes the motion of each handle visible.',
        '四段 LocoManiLab 仿真回放记录开冰箱、开烤箱和开抽屉的尝试。从侧面可以观察手部与把手的相对位置。'
      ]
    },
    {
      key: 'agent-g1-hardware',
      aspectRatio: 9 / 16,
      title: ['G1 tabletop can manipulation', 'G1 真机部署 · 桌面饮料罐操作'],
      caption: [
        'Ten hardware clips at 4× speed show the hand reaching for, grasping and tilting the can. In some clips, a person helps reposition the can.',
        '10 段真机测试，4 倍速播放。灵巧手接近、抓持并倾斜饮料罐，部分片段中有人协助调整罐体位置。'
      ]
    }
  ],
  'wla-g1-deployment': [
    {
      key: 'wla-g1-blocks',
      title: ['G1 and Revo2 at the table', 'G1 与 Revo2 的桌面真机演示'],
      caption: [
        'Two hardware runs show the hand reaching for a block and moving over the plate. Watch the fingers and where the block lands.',
        '两段真机实录展示灵巧手接近积木、移向圆盘的过程，可以对照手指开合与积木落点。'
      ]
    },
    {
      key: 'wla-g1-bench',
      title: ['Testing the deployment on G1', 'G1 上机联调'],
      caption: [
        'The G1 runs on a support rig during two deployment checks. These views show the setup and the resulting arm motions.',
        '两次上机测试中，G1 在保护吊架上运行。画面可见测试台布置和手臂动作。'
      ]
    },
    {
      key: 'wla-grasp-diagnosis',
      title: ['Reaching the target but missing the grasp', '能接近目标，仍未抓稳'],
      caption: [
        'Two hardware excerpts from grasp tests with a model post-trained on 173 demonstrations. The tests exposed a gap between locating the block and closing the fingers around it.',
        '使用 173 条示范后训练的模型进行真机抓取测试。两段录像记录了积木已能定位、手指仍未形成有效抓握的阶段。'
      ]
    },
    {
      key: 'wla-viewer',
      title: ['Camera and joint feedback on Thor', 'Thor 上的相机与关节反馈'],
      caption: [
        'Two recordings of the read-only G1 viewer show the robot pose beside the camera image. The second recording includes tracking and hand signals during an action-prefix test.',
        '两次只读监控录屏把机器人姿态与相机画面放在一起。第二段是动作前缀测试时的跟踪与手部反馈。'
      ]
    },
    {
      key: 'wla-hand-check',
      title: ['Hands-on controller checks', '手部控制与人工辅助排查'],
      caption: [
        'The hand controller is tested at the bench. The second shot shows an operator supporting the hand during diagnosis.',
        '在台架上检查手部控制。第二段近景中，操作者用手辅助检查灵巧手动作。'
      ]
    }
  ],
  'robot-learning-data-pipeline': [
    {
      key: 'rx101-gripper-contact',
      title: ['RX101 gripper contact in simulation', 'RX101 夹爪接触仿真'],
      caption: [
        'The single trial shows the native gripper closing on an orange block. The grid that follows is an open-loop comparison run with finger closure disabled.',
        '先看原生夹爪夹持橙色方块，再看网格画面里的不闭合对照。这两组是早期开环仿真实验。'
      ]
    },
    {
      key: 'grail-retargeting',
      title: ['Retargeting one tabletop motion', '同一桌面动作的跨机型重定向'],
      caption: [
        'A GRAIL tabletop motion is replayed on G1, then compared side by side on G1 and RX. The last shot shows the virtual head-camera view.',
        '先看 GRAIL 桌面动作在 G1 上的回放，再并排比较 G1 与 RX 的动作。最后切到头部虚拟相机视角。'
      ]
    },
    {
      key: 'rx101-rgbd',
      title: ['Object variations and head-camera RGB-D', '物体变化与头部 RGB-D 观测'],
      caption: [
        'A grid shows trials with different simulated objects. In the following trial the head camera renders color on the left and optical depth on the right.',
        '网格画面展示替换物体资产后的仿真试验。随后的一段头部相机回放左侧是彩色图像，右侧是对应的深度图。'
      ]
    },
    {
      key: 'rx101-mobile-replay',
      title: ['Replaying the approach and grasp', '从移动接近到抓取的仿真回放'],
      caption: [
        'The first excerpt follows the robot as it approaches the table. A separate diagnostic replay shows the arm trajectory around grasp and release.',
        '第一段跟随机器人走向桌边。第二段是独立的诊断回放，可观察抓取、抬起与释放附近的手臂轨迹。'
      ]
    },
    {
      key: 'trajectory-alignment',
      title: ['A mismatched training sample', '一条未对齐的训练样本'],
      caption: [
        'The retargeted robot motion and the corresponding source video are shown at the same timestamps. The hand movements disagree in this sampled episode.',
        '并排查看同一时间段的机器人重定向动作与源视频。这条抽查样本中，手部动作没有对齐。'
      ]
    }
  ],
  'sonic-data-reuse': [
    {
      key: 'sonic-reencoding',
      title: ['Replaying a re-encoded motion', '重编码后的动作回放'],
      caption: [
        'The migration tool replays an archived motion in MuJoCo alongside live error measurements. The interactive demo linked above uses synthetic examples.',
        '迁移工具在 MuJoCo 中回放归档动作，并显示当前帧的误差。上方可交互的网页演示使用合成算例。'
      ]
    }
  ],
  'haic-rx-box-carrying': [
    {
      key: 'haic-teacher-student',
      title: ['Teacher and student on RX P2', 'RX P2 搬箱的教师与学生策略'],
      caption: [
        'The teacher rollout plays first, followed by the student. Compare where the hands meet the box as each simulated robot lifts and carries it.',
        '先播放教师策略，再播放学生策略。可以对照两段仿真里双手接触箱体的位置，以及起身搬运时的姿态。'
      ]
    },
    {
      key: 'haic-box-data',
      title: ['Box contact during training', '训练中的箱体接触'],
      caption: [
        'The first clip shows the training motion. Two development rollouts follow, including an early run with an unreliable grasp on the box.',
        '先看片段中的训练参考动作，再看两个开发阶段的策略回放。早期回放可观察到手与箱体接触不稳。'
      ]
    }
  ],
  'atom-pico-teleoperation': [
    {
      key: 'pico-teleoperation-hardware',
      title: ['Whole-body PICO teleoperation on hardware', 'PICO 全身遥操作真机演示'],
      caption: [
        'The operator wearing a PICO headset and the humanoid are in the same shot. On a support rig, the robot follows the operator’s steps, arm movements and squat.',
        '佩戴 PICO 头显的操作者与人形机器人同框。机器人连着保护架，跟随操作者迈步、抬臂和下蹲。'
      ]
    }
  ],
  'supermimic-reproduction': [
    {
      key: 'supermimic-playback',
      title: ['A walking reference in MuJoCo', '行走参考的 MuJoCo 回放'],
      caption: [
        'A recorded walking reference drives this simulation-to-simulation test of the reproduced policy.',
        '用录制的行走动作作为参考，在 MuJoCo 中验证复现策略的仿真迁移。'
      ]
    }
  ],
  'deployment-of-a-full-body-motion-control-algorithm-for-humanoid-robots': [
    {
      key: 'tracking-sim',
      src: '/videos/project_1_demo_1.mp4',
      title: ['Motion tracking in simulation', '全身动作跟踪仿真'],
      caption: [
        'The simulated humanoid steps and turns while tracking a motion reference.',
        '仿真人形机器人在跟踪参考动作时迈步、转身。'
      ]
    },
    {
      key: 'tracking-hardware',
      src: '/videos/atom_final_demo.mp4',
      title: ['Whole-body control on hardware', '全身控制真机演示'],
      caption: [
        'Lab footage shows the robot executing tracked motions on hardware.',
        '实验室实录展示机器人在真机上执行跟踪动作。'
      ]
    }
  ],
  'humanoid-robot-music-conductor': [
    {
      key: 'conducting-reference',
      src: '/videos/project2_demo3.mp4',
      title: ['The conducting reference', '指挥动作参考'],
      caption: [
        'A human figure replays the conducting motion used as a reference.',
        '用人体模型回放指挥动作参考。'
      ]
    },
    {
      key: 'conducting-arms',
      src: '/videos/project2_demo2.mp4',
      title: ['Arm trajectories in simulation', '双臂轨迹仿真'],
      caption: [
        'The visualization follows the robot arm as the conducting motion is mapped to joint targets.',
        '在可视化界面中观察指挥动作映射到机器人关节后的手臂轨迹。'
      ]
    },
    {
      key: 'conducting-hardware',
      src: '/videos/conducting_demo_1.mp4',
      title: ['Conducting on hardware', '真机指挥'],
      caption: [
        'The robot performs the conducting gestures with both arms.',
        '机器人在真机上用双臂执行指挥动作。'
      ]
    }
  ],
  'yolov8-and-moveit2-based-object-pick-and-place': [
    {
      key: 'moveit-sim',
      src: '/videos/grasp_ik_demo1.mp4',
      title: ['Grasp planning in simulation', '仿真抓取规划'],
      caption: [
        'The desktop recording shows robot planning and the simulated tabletop grasp.',
        '录屏展示机器人规划界面与仿真桌面抓取。'
      ]
    },
    {
      key: 'moveit-hardware',
      src: '/videos/grasp_ik_demo2.mp4',
      title: ['Grasping the target on hardware', '真机抓取目标物'],
      caption: [
        'A close view shows the gripper approaching and grasping the pink target.',
        '近景记录夹爪接近并抓取粉色目标物。'
      ]
    }
  ]
}

export function getProjectFilms(projectId: string, lang: PortfolioLanguage) {
  const index = lang === 'en' ? 0 : 1
  return (filmsByProject[projectId] ?? []).map((film) => ({
    src: film.src ?? `/videos/project-films/${film.key}.mp4`,
    poster: `/images/project-films/${film.key}.webp`,
    aspectRatio: film.aspectRatio,
    title: film.title[index],
    caption: film.caption[index]
  }))
}
