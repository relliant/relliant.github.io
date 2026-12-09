import type { PortfolioLanguage, PortfolioProject } from './portfolio-types'

export function getAdditionalProjects(lang: PortfolioLanguage): PortfolioProject[] {
  const text = (en: string, zh: string) => (lang === 'en' ? en : zh)
  const supermimic = 'https://github.com/relliant/supermimic'

  return [
    {
      id: 'sonic-data-reuse',
      title: text('Reusing teleoperation data across SONIC versions', 'SONIC 跨版本遥操数据复用'),
      summary: text(
        'I used synchronized robot states and motion references to regenerate SONIC v1.1 action tokens for 1,533 historical trajectories across 13 tasks.',
        '我对齐机器人状态与动作参考，为 13 类任务的 1,533 条历史遥操轨迹重新生成 SONIC v1.1 动作编码。'
      ),
      detail: [
        text(
          'I retained the original observations and checked the joint ordering, velocity differences and root orientation against the official C++ implementation using 636 real-trajectory frames. A separate regression in the public repository found that 658 of 660 candidate frames had enough synchronized data for relabeling.',
          '我保留原始观测，用 636 帧真实轨迹与官方 C++ 实现核对关节顺序、速度差分及根朝向。公开仓库另有一次回归验证，660 个候选帧中有 658 帧具备重标注所需的同步数据。'
        ),
        text(
          'In the interactive demo, switch between a synthetic record with motion references and one containing only old tokens to see which rows the new encoder can label.',
          '在交互演示中，可以切换带动作参考和只含旧 token 的两组合成记录，查看新版编码器能为哪些行生成标签。'
        )
      ],
      links: [
        {
          label: text(
            'Try interactive relabeling (synthetic data, Chinese)',
            '体验交互重标注（合成数据）'
          ),
          href: 'https://relliant.github.io/motion-data-reuse-demo/#migration',
          kind: 'demo'
        },
        {
          label: text('Relabeling code and examples', '重标注代码与算例'),
          href: 'https://github.com/relliant/motion-data-reuse-demo'
        }
      ]
    },
    {
      id: 'parallel-ankle-kinematics',
      title: text(
        'Tools for closed-chain modeling and control-space analysis of the RX parallel ankle',
        'RX 并联踝闭环机构建模与控制空间分析工具链'
      ),
      date: '2026.11',
      summary: text(
        'I independently developed tools to model and diagnose the parallel ankle. I analyzed feasible poses and motor response, then used the results to select training motions, adjust ankle PD gains and retrain the policies.',
        '独立开发并联踝建模与诊断工具，分析可行姿态和电机响应，据此筛选训练动作、调整踝部 PD 增益并重训策略。'
      ),
      detail: [
        text(
          'I derived forward and inverse kinematics and the analytical Jacobian, compared five MuJoCo model formulations, and scanned 6,561 right-ankle poses. Of these, 1,279 (19.5%) were unreachable or singular. After motion selection, PD gain adjustment and retraining of SONIC and SuperMimic, the simulated and physical single-leg lifts tracked more closely.',
          '我推导正逆运动学与解析雅可比，在 MuJoCo 对比五种建模方式。右踝扫描的 6,561 个姿态中，1,279 个（19.5%）不可达或处于奇异位形。重新筛选动作、调整 PD 增益并重训 SONIC 和 SuperMimic 后，单脚抬起动作的仿真与真机差距缩小。'
        ),
        text(
          'The public RX demo uses a synthetic linkage. Switch assembly solutions or drag the timeline to compare reset errors. The separate Walker study includes offline models and saved simulation trajectories.',
          '公开 RX 交互台架使用合成连杆模型，可切换两个装配解，或拖动时间轴比较复位误差。另有 Walker 踝部的离线建模分析和可复算的仿真轨迹。'
        )
      ],
      links: [
        {
          label: text(
            'Open the interactive RX test bench (synthetic, Chinese)',
            '打开 RX 交互台架（合成模型）'
          ),
          href: 'https://relliant.github.io/parallel-ankle-kinematics-demo/',
          kind: 'demo'
        },
        {
          label: text('Walker analysis and trajectories', 'Walker 分析与仿真轨迹'),
          href: 'https://github.com/relliant/parallel-ankle-kinematics-demo/tree/main/walker'
        }
      ]
    },
    {
      id: 'haic-rx-box-carrying',
      title: text(
        'HAIC box carrying on level ground and slopes with RX P2',
        'HAIC 搬箱策略的 RX P2 适配与上坡训练'
      ),
      date: text('Aug–Nov 2026', '2026 年 8–11 月'),
      summary: text(
        'I adapted HAIC to the 27-joint RX P2 in Isaac Lab and trained teacher and student policies for box carrying. Starting from the flat-ground teacher enabled uphill training.',
        '我在 Isaac Lab 中为 27 自由度 RX P2 适配 HAIC，训练平地搬箱的教师与学生策略，再用平地教师策略启动搬箱上坡训练。'
      ),
      detail: [
        text(
          'Rescaling the reference box position relative to the pelvis during retargeting reduced mean hand-to-box distance in the reference grasp phase from 12.6 cm to 4.9 cm. I tuned the balance rewards and changed student distillation from mean squared error to KL divergence.',
          '重定向时按腿长调整箱体相对骨盆的位置，参考动作抓握阶段的手到箱体平均距离由 12.6 cm 降至 4.9 cm。我调整平衡奖励，并将学生蒸馏损失从均方误差改为 KL 散度。'
        )
      ],
      result: text(
        'In simulation the flat-ground teacher reached 92.9% success and the student improved from 15–20% to 91.4%. Initializing from the flat-ground teacher raised uphill success from 0% to over 60%.',
        '仿真中，平地搬箱教师策略成功率达到 92.9%，学生策略由 15%–20% 提升至 91.4%。用平地教师热启动后，上坡成功率从 0% 提升至 60% 以上。'
      ),
      links: [
        {
          label: text('Training log (Chinese)', '仿真训练日志'),
          href: 'https://github.com/relliant/HAIC/blob/main/TRAINING_LOG.md'
        },
        {
          label: text('RX P2 adaptation notes', 'RX P2 适配说明'),
          href: 'https://github.com/relliant/HAIC/blob/main/README_rx_p2.md'
        }
      ]
    },
    {
      id: 'atom-pico-teleoperation',
      title: text(
        'ATOM implementation: whole-body teleoperation with PICO',
        'ATOM 技术实现：PICO 全身遥操作'
      ),
      summary: text(
        'I connected live PICO body tracking to the Tienkung humanoid over ROS 2. In the recording, the robot follows the operator’s arm and leg movements on a support rig.',
        '我将 PICO 实时人体跟踪通过 ROS 2 接入天工真机。录像中，机器人连着保护架，跟随操作者的手臂和腿部动作。'
      ),
      detail: [
        text(
          'The public runtime includes MuJoCo configurations for G1, Tienkung and Walker. A separate Walker mode controls the arms and hands and records demonstration episodes. The main ATOM project covers policy training and the simulation and hardware tracking tests.',
          '公开的运行程序提供 G1、天工和 Walker 的 MuJoCo 配置，另有 Walker 双臂与手部遥操模式，可按回合保存采集示范。ATOM 主项目介绍了策略训练，并附仿真与真机动作跟踪录像。'
        )
      ],
      links: [
        {
          label: text('PICO teleoperation code', 'PICO 遥操作代码'),
          href: 'https://github.com/relliant/ATOM_Teleop'
        },
        {
          label: text('ATOM training and tracking tests', 'ATOM 训练与全身跟踪验证'),
          href: '#deployment-of-a-full-body-motion-control-algorithm-for-humanoid-robots'
        }
      ]
    },
    {
      id: 'supermimic-reproduction',
      title: text(
        'Reproducing SuperMimic world-model whole-body tracking, training on the full dataset and making deployment compatible with SONIC',
        'SuperMimic 世界模型全身跟踪复现、全量训练与部署兼容'
      ),
      date: '2026.10 — 2026.11',
      summary: text(
        'I helped reproduce SuperMimic and integrate the team’s code. I was responsible for training on the full LAFAN1 and BONES-SEED datasets, running domain-randomization and sampling ablations, investigating and addressing degradation in long training runs, and checking compatibility with the SONIC runtime and PICO teleoperation.',
        '参与 SuperMimic 复现与团队代码整合，负责 LAFAN1 与 BONES-SEED 全量模型训练、DR/采样消融、长时间训练退化复盘与修复，以及 SONIC 部署接口与 PICO 遥操作兼容验证。'
      ),
      detail: [
        text(
          'After a single-GPU reproduction, I trained on about 132,600 motions with two GPUs, corrected the left/right foot friction randomization and investigated degradation during long world-model rollouts. I aligned the observations and latent representation with SONIC, exported checkpoints to ONNX and tested recorded and live PICO references in MuJoCo.',
          '单卡复现后，我用两张 GPU 在约 13.26 万条动作上训练，修复双脚摩擦独立随机造成的偏差，排查世界模型长时间训练退化。为兼容 SONIC，我对齐观测和潜变量，导出 ONNX 策略，在 MuJoCo 分别用录制参考和 PICO 实时输入验证。'
        )
      ],
      result: text(
        'The single-GPU LAFAN1 model passed 40/40 in-distribution MuJoCo Sim2Sim tests after about two hours of training. In the nominal training-set simulation evaluation, 99.994% of motions completed without triggering a hard termination. Several policy versions were also tested on hardware for SONIC compatibility.',
        'LAFAN1 单卡训练约两小时后，MuJoCo 同分布 Sim2Sim 测试 40/40 通过。全量模型在训练集名义环境的仿真评测中，99.994% 的动作未触发硬终止。多个版本另行做了 SONIC 接口兼容的真机验证。'
      ),
      links: [
        {
          label: text('Deployment guide', '中文部署指南'),
          href: `${supermimic}/blob/main/deployment/${text('README.md', 'README.zh-CN.md')}`
        },
        { label: text('Reproduction code', '复现代码'), href: supermimic },
        {
          label: text(
            'PICO hardware teleoperation in the ATOM project',
            'ATOM 项目的 PICO 真机遥操作'
          ),
          href: '#atom-pico-teleoperation-films'
        }
      ]
    },
    {
      id: 'humanoid-robot-music-conductor',
      title: text('A humanoid robot conducting on stage', '人形机器人舞台音乐指挥'),
      date: text('May 2026', '2026 年 5 月'),
      summary: text(
        'I retargeted a conductor’s arm gestures and trained a lower-body balance policy so the robot could stand and conduct with both arms during a live performance.',
        '我重定向指挥视频中的双臂动作，训练下半身平衡策略，让机器人在文艺晚会上稳定站立并完成双臂指挥。'
      ),
      detail: [
        text(
          'I extracted poses with GVHMR, filtered the arm trajectories and retargeted them through inverse kinematics. I trained the balance policy in Isaac Lab, combined it with the arm targets and updated the low-level PD controller at 50 Hz on the real robot.',
          '我用 GVHMR 提取人体姿态，对双臂轨迹滤波平滑并用逆运动学重定向。在 Isaac Lab 训练下半身平衡策略，与手臂目标融合后，以 50 Hz 更新真机底层 PD 控制目标。'
        )
      ],
      links: [
        {
          label: text('Motion retargeting code', '动作重定向代码'),
          href: 'https://github.com/relliant/WBC-data-processing'
        }
      ]
    },
    {
      id: 'yolov8-and-moveit2-based-object-pick-and-place',
      title: text(
        'Humanoid pick-and-place with YOLOv8 and MoveIt 2',
        '基于 YOLOv8 与 MoveIt 2 的人形机器人抓取与放置'
      ),
      date: text('Oct–Dec 2025', '2025 年 10–12 月'),
      summary: text(
        'I connected object recognition, target localization and dual-arm planning in Isaac Sim, then deployed the ROS 2 pipeline on hardware to grasp a designated object.',
        '我在 Isaac Sim 中打通目标识别、定位与双臂规划，通过 ROS 2 部署到真机，完成指定物体抓取。'
      ),
      detail: [
        text(
          'I built the USD scene and a ZMQ bridge using the same ROS 2 interfaces as the physical robot. YOLOv8 and a vision-language model identified the target. Camera calibration and TF transforms produced the grasp pose, and MoveIt 2 inverse kinematics converted it to joint commands for the two arms.',
          '我搭建 USD 场景与 ZMQ 通信桥，使仿真和真机使用一致的 ROS 2 接口。用 YOLOv8 与视觉语言模型识别目标，经相机标定及 TF 变换得到抓取位姿，再用 MoveIt 2 逆运动学求解双臂关节指令。'
        )
      ],
      links: [
        {
          label: text('Tienkung MoveIt configuration', '天工 MoveIt 配置包'),
          href: 'https://github.com/relliant/tk_moveit_config'
        }
      ]
    },
    {
      id: 'simulation-and-control-of-the-tiago-mobile-manipulator-in-gazebo',
      title: text(
        'TIAGo mobile manipulation in Gazebo',
        'TIAGo 移动机械臂在 Gazebo 中的仿真与控制'
      ),
      date: text('May 2025', '2025 年 5 月'),
      summary: text(
        'I combined ROS navigation and MoveIt arm planning to make TIAGo navigate, align with a target and perform pick-and-place in Gazebo.',
        '我在 Gazebo 中将 ROS 导航与 MoveIt 机械臂规划接到 TIAGo 上，完成自主移动、目标对准和抓放仿真。'
      ),
      detail: [
        text(
          'I used the PAL Robotics TIAGo model and OMPL’s RRT and RRT* planners, then time-parameterized the arm paths to smooth joint velocities. Gmapping and Move Base handled navigation and obstacle avoidance, with ArUco pose feedback for final alignment and placement.',
          '使用 PAL Robotics 的 TIAGo 模型，在 OMPL 中配置 RRT 与 RRT* 进行关节空间规划，以轨迹时间参数化平滑关节速度。用 Gmapping、Move Base 完成导航避障，再结合 ArUco 位姿反馈对准与放置目标。'
        )
      ],
      links: []
    }
  ]
}
