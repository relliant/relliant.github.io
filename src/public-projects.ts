export const tienkungMoveIt = {
  href: 'https://github.com/relliant/tk_moveit_config',
  en: 'TienKung MoveIt configuration',
  zh: '天工 MoveIt 配置包'
}

export function getPublicProjects(lang: 'en' | 'zh') {
  const text = (en: string, zh: string) => (lang === 'en' ? en : zh)
  const agentHarness = 'https://github.com/relliant/agentic_robotics'
  const wlaDeployment = 'https://github.com/relliant/WLA-deploy'
  const supermimic = 'https://github.com/relliant/supermimic'

  return [
    {
      id: 'embodied-agent-evaluation',
      title: text('Cross-engine evaluation of humanoid agents', '具身 Agent 跨引擎评测'),
      summary: text(
        'Built an ATLAS-based evaluation harness in Isaac Sim and MuJoCo to test how a G1 agent plans new tasks and selects skills without task-specific fine-tuning.',
        '基于 ATLAS 搭建 Isaac Sim 与 MuJoCo 双后端评测框架，检验 Agent 能否在未经专项微调的情况下，为 G1 拆解新任务、选择已有技能。'
      ),
      detail: text(
        'In box-carrying and drawer-opening tasks, the agent plans from RGB-D observations and can call SAM3 to locate objects. A separate evaluator checks the simulated scene. In one drawer trial it caught a premature finish because the drawer had not reached the required opening.',
        '在搬箱和开抽屉任务中，Agent 根据 RGB-D 观测规划下一步，可调用 SAM3 定位物体。独立评测器根据仿真状态核对结果。在一次开抽屉测试中，它发现 Agent 提前报告了完成，此时抽屉开度仍未达标。'
      ),
      links: [
        { label: text('Evaluation code', '查看评测代码'), href: agentHarness },
        {
          label: text('Task configurations and results (Chinese)', '任务配置与评测记录'),
          href: `${agentHarness}/blob/main/docs/task_authoring.md`
        },
        {
          label: text('Decision replay guide', '决策回放说明'),
          href: `${agentHarness}/blob/main/docs/model_process_video.md`
        }
      ]
    },
    {
      id: 'wla-g1-deployment',
      title: text('MD-WLA deployment on Unitree G1', 'MD-WLA 的 G1 真机部署'),
      summary: text(
        'Connected MD-WLA inference on Thor to the G1 body controller and Revo2 hands so the robot can execute motion plans from camera images and joint observations.',
        '将 Thor 上的 MD-WLA 推理接入宇树 G1 的身体控制器和 Revo2 灵巧手，让机器人根据相机画面和关节状态执行动作计划。'
      ),
      detail: text(
        'On G1, SONIC decodes the body-motion tokens while a separate controller sends targets to the hands. To diagnose grasping errors, a read-only viewer shows the camera feed alongside the model’s hand targets and the positions measured by the Revo2 hands.',
        'G1 端用 SONIC 解码身体动作 token，通过独立的手部控制器执行双手目标。排查抓握偏差时，可以在只读监控页上对照相机画面、模型给出的手部目标和 Revo2 的实测位置。'
      ),
      links: [
        { label: text('Deployment code', '查看部署代码'), href: wlaDeployment },
        {
          label: text('Runtime data flow (Chinese)', '推理与执行的数据流'),
          href: `${wlaDeployment}/blob/main/docs/md_wla_runtime_pipeline.md`
        },
        {
          label: text('Monitoring guide', '监控与诊断说明'),
          href: `${wlaDeployment}/blob/main/docs/md_wla_web_viewer.md`
        }
      ]
    },
    {
      id: 'robot-learning-data-pipeline',
      title: text(
        'Data pipeline for robot pretraining and post-training',
        '具身模型预训练与后训练数据管线'
      ),
      summary: text(
        'Built an OSS-to-LeRobot converter for a pretraining corpus of about 20,000 hours of robot trajectories. For post-training, I curated teleoperation demonstrations and generated pick-and-place trajectories in simulation.',
        '为约 2 万小时的多任务预训练轨迹搭建从 OSS 到 LeRobot 的批量转换管线。后训练阶段，筛选真机遥操示范，并在仿真中生成抓放轨迹。'
      ),
      detail: [
        text(
          'I validated episodes at ingestion, mapped end-effector poses to find gaps in workspace coverage, and used model annotations to split long trajectories into subtasks. For medicine retrieval, I compared joint traces with camera footage to check drawer-opening paths, target visibility and whether a grasp succeeded on the first attempt. The post-training sets contained 763 selected demonstrations for medicine retrieval and 303 for book retrieval.',
          '入库时逐批校验数据，用末端位姿分布找出采集盲区，并用模型标注的子任务边界切分长轨迹。筛选取药示范时，对照关节曲线和相机回放检查开屉路径、目标是否持续可见，以及抓取是否一次完成。后训练最终选用 763 条取药示范和 303 条取书示范。'
        ),
        text(
          'I reproduced a GRAIL tabletop grasp in Isaac Lab and rendered first-person RGB-D with a virtual head camera. For RX101 mobile pick-and-place, I retargeted Kimodo motions and refined the arm path from the pose where the robot actually stopped in simulation. I replayed the controls in MuJoCo to check balance, clearance from the table, sustained gripper contact and final object placement. The simulation work produced over 3,000 stationary tabletop trajectories and over 200 mobile manipulation trajectories.',
          '在 Isaac Lab 复现 GRAIL 桌面抓取，用头部虚拟相机生成第一视角 RGB-D。为 RX101 合成移动抓放轨迹时，将 Kimodo 动作重定向到机器人，再从仿真中实际停稳的姿态优化手臂轨迹。在 MuJoCo 中重放控制序列，检查机器人是否站稳、机身是否碰桌、夹爪能否持续夹持，以及物体是否落入目标区。共生成 3,000 多条原地桌面操作轨迹和 200 多条移动操作轨迹，均为仿真数据。'
        ),
        text(
          'For SONIC v1.1, I regenerated action labels from the original motion references for 1,533 historical trajectories across 13 tasks. The public batch demo uses synthetic records to show how labels are generated and why some rows are skipped.',
          '为适配 SONIC v1.1，从原始动作参考重新生成标签，复用了 13 类任务的 1,533 条历史轨迹。公开的批量演示使用合成记录，逐行展示标签如何生成，以及有些行为什么无法导出。'
        )
      ],
      links: [
        {
          label: text('Try SONIC batch relabeling (Chinese)', '体验 SONIC 批量重标注'),
          href: 'https://relliant.github.io/motion-data-reuse-demo/#pipeline'
        },
        {
          label: text('GRAIL tabletop retargeting for RX', 'GRAIL 桌面抓取的 RX 重定向说明'),
          href: 'https://github.com/relliant/GRAIL/blob/main/RX_USAGE.md'
        },
        {
          label: text('SONIC version migration details', 'SONIC 跨版本复用详情'),
          href: '#sonic-data-reuse'
        }
      ]
    },
    {
      id: 'sonic-data-reuse',
      title: text(
        'Reusing motion demonstrations across SONIC versions',
        'SONIC 跨版本示范数据复用'
      ),
      summary: text(
        'Recover the motion reference from an older demonstration and use the target SONIC encoder to generate new training labels.',
        '从旧版示范中恢复动作参考，用目标版本的 SONIC 编码器重新生成训练标签。'
      ),
      detail: text(
        'The interactive demo uses synthetic data. Switch to a recording that contains only old tokens to see why a motion reference is needed. In a separate regression run documented in the repository, 658 of 660 candidate frames had enough synchronized data to generate labels.',
        '交互演示使用合成数据。切换到只保留旧 token 的记录，可以看到缺少动作参考时为什么无法生成新标签。仓库另记录了一次工程回归验证，660 个候选帧中有 658 帧具备足够的同步数据，可生成标签。'
      ),
      links: [
        {
          label: text('Try the relabeling demo (Chinese)', '体验重标注演示'),
          href: 'https://relliant.github.io/motion-data-reuse-demo/#migration'
        },
        {
          label: text('Relabeling code and examples', '重标注代码与算例'),
          href: 'https://github.com/relliant/motion-data-reuse-demo'
        }
      ]
    },
    {
      id: 'parallel-ankle-kinematics',
      title: text('Parallel ankle kinematics', '并联踝运动学'),
      summary: text(
        'Switch between two assembly solutions on a synthetic RX test bench, or inspect the offline Walker ankle simulation trajectories.',
        '在 RX 合成台架上切换两个装配解，也可查看独立的 Walker 踝部离线仿真研究。'
      ),
      detail: text(
        'Drag the RX replay timeline to compare linkage errors after two different resets. The Walker study compares five models and includes two saved simulation trajectories for recalculating tracking error.',
        '拖动 RX 回放时间轴，可以比较两种复位方式产生的连杆长度误差。Walker 研究对照了五种模型，并附有两条可重新计算跟踪误差的仿真轨迹。'
      ),
      links: [
        {
          label: text('Explore the RX test bench (Chinese)', '打开 RX 交互台架'),
          href: 'https://relliant.github.io/parallel-ankle-kinematics-demo/'
        },
        {
          label: text('Walker analysis and trajectories', 'Walker 分析与仿真轨迹'),
          href: 'https://github.com/relliant/parallel-ankle-kinematics-demo/tree/main/walker'
        }
      ]
    },
    {
      id: 'haic-rx-box-carrying',
      title: text('HAIC box carrying on RX P2', 'HAIC 搬箱任务的 RX P2 适配'),
      summary: text(
        'Adapted the HAIC box-carrying task to the 27-joint RX P2 humanoid in Isaac Lab.',
        '在 Isaac Lab 中将 HAIC 搬箱任务适配到 27 个关节的 RX P2 人形机器人。'
      ),
      detail: text(
        'The robot’s shorter reach required a change to the reference motion. Rescaling the box trajectory during retargeting reduced the mean hand-to-box distance in the reference grasp phase from 12.6 cm to 4.9 cm. The training log records the correction and subsequent flat-ground and slope experiments.',
        'RX P2 臂展较短，重定向时需要一并调整箱体的参考轨迹。修正后，参考动作抓握阶段的手到箱体平均距离从 12.6 厘米降至 4.9 厘米。训练日志记录了这次修正以及后续的平地和上坡仿真实验。'
      ),
      links: [
        {
          label: text('Read the training log (Chinese)', '阅读仿真训练日志'),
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
      title: text('ATOM teleoperation with PICO', 'ATOM 的 PICO 遥操作'),
      summary: text(
        'Map PICO body tracking to humanoid motion in MuJoCo and send whole-body references to TienKung over ROS 2.',
        '将 PICO 人体追踪映射到 MuJoCo 中的人形机器人，并通过 ROS 2 向天工发送全身动作参考。'
      ),
      detail: text(
        'The ATOM teleoperation runtime includes MuJoCo configurations for G1, TienKung and Walker. A separate Walker mode controls the arms and hands and includes a recorder for demonstration episodes.',
        'ATOM 遥操作仓库提供 G1、天工和 Walker 的 MuJoCo 配置。Walker 另有双臂与手部遥操作模式，配套的采集程序可按回合保存示范。'
      ),
      links: [
        {
          label: text('Browse the teleoperation code', '查看遥操作代码'),
          href: 'https://github.com/relliant/ATOM_Teleop'
        }
      ]
    },
    {
      id: 'supermimic-reproduction',
      title: text('SuperMimic reproduction and MuJoCo playback', 'SuperMimic 复现与 MuJoCo 回放'),
      summary: text(
        'Export a G1 motion-tracking policy to ONNX and test it in MuJoCo with recorded motion or a live PICO reference.',
        '把 G1 动作跟踪策略导出为 ONNX，在 MuJoCo 中用录制动作或实时 PICO 输入验证回放。'
      ),
      detail: text(
        'This unofficial reproduction uses Isaac Lab for training. The deployment guide covers policy export, switching reference sources, and testing the simulation runtime with recorded poses.',
        '这份非官方复现使用 Isaac Lab 训练策略。部署文档给出了策略导出、参考源切换，以及用已录制姿态测试仿真运行程序的方法。'
      ),
      links: [
        {
          label: text('Read the deployment guide', '阅读中文部署指南'),
          href: `${supermimic}/blob/main/deployment/${text('README.md', 'README.zh-CN.md')}`
        },
        { label: text('Browse the reproduction code', '查看复现代码'), href: supermimic }
      ]
    }
  ]
}
