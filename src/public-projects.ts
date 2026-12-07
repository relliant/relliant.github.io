export const tienkungMoveIt = {
  href: 'https://github.com/relliant/tk_moveit_config',
  en: 'TienKung MoveIt configuration',
  zh: '天工 MoveIt 配置包'
}

export function getPublicProjects(lang: 'en' | 'zh') {
  const text = (en: string, zh: string) => (lang === 'en' ? en : zh)
  const supermimic = 'https://github.com/relliant/supermimic'

  return [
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
