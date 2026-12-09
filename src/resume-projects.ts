import publicationCover from '@/assets/intro_pic.png'

import { atomLinks } from './atom-links'
import type { PortfolioGroup, PortfolioLanguage } from './portfolio-types'
import { getAdditionalProjects } from './public-projects'

export function getProjectGroups(lang: PortfolioLanguage): PortfolioGroup[] {
  const text = (en: string, zh: string) => (lang === 'en' ? en : zh)
  const agentHarness = 'https://github.com/relliant/agentic_robotics'
  const wlaDeployment = 'https://github.com/relliant/WLA-deploy'

  return [
    {
      id: 'internship-experience',
      label: text('Internship Experience', '实习经历'),
      organization: text(
        'Mondo Robotics · Robotics Algorithms Intern',
        '深圳市妙动科技有限公司 · 机器人算法实习生'
      ),
      period: '2026.08 — 2026.12',
      items: [
        {
          id: 'embodied-agent-evaluation',
          title: text(
            'Hierarchical Embodied Agent Harness and Cross-Engine Evaluation Benchmark',
            '基于分层架构的具身 Agent Harness 与跨引擎评测 Benchmark'
          ),
          date: '2026.11 — 2026.12',
          background: text(
            'End-to-end VLA / WAM models still have limited generalization on long-horizon tasks. The team explored a hierarchy in which System 2 plans tasks, System 1 executes skills, and System 0 controls whole-body motion, enabling a large model to address new tasks by composing existing skills.',
            '端到端 VLA / WAM 在长程任务中的泛化仍受限。团队探索由 System 2 规划任务、System 1 执行技能、System 0 控制全身动作的分层架构，让大模型通过组合已有 skills 应对新任务。'
          ),
          summary: text(
            'I built the agentic_robotics cross-engine evaluation framework and designed zero-shot task evaluations for existing open-source simulators, the in-house simulator, and real robots. These test whether a model can decompose instructions, compose skills, and judge task completion from feedback without fine-tuning on the target task. I also integrated Isaac Sim and MuJoCo, developed the Orin hardware control bridge, deployed the TensorRT policy, and diagnosed and regression-tested simulation scheduling faults.',
            '搭建 agentic_robotics 跨引擎评测框架，面向现有开源仿真、自研仿真及真机设计零样本（zero-shot）任务评测，检验模型能否在未经目标任务微调的情况下拆解指令、组合 skills 并根据反馈判断任务是否完成，并完成 Isaac Sim 与 MuJoCo 联调、Orin 真机控制桥开发、TensorRT 策略部署及仿真调度故障的定位与回归验证。'
          ),
          detail: [
            {
              label: text(
                'Multi-agent orchestration and safety boundaries',
                '多角色 Agent 编排与安全边界'
              ),
              text: text(
                'For the box-shelving task, I aligned the demonstration video with 50 Hz motion references by timestamp. The model identified seven stages from approach and contact through lifting, carrying, placing, releasing and withdrawing the hands. Local checks verified stage order and reference-motion provenance. During execution, the model called SAM3 through an allowlist, checked the current stage against recent observations, and planned the next step.',
                '以搬箱上架为例，将机器人示范视频与 50 Hz 动作参考按时间戳对齐，由模型划分接近、接触、抬升、搬运、放置、松手与撤手七个阶段。本地校验阶段顺序及参考动作来源。在线执行时，模型通过白名单调用 SAM3，依据近期观测复核当前阶段的结果，再规划下一步。'
              )
            },
            {
              label: text('Motion correction and task retries', '动作修正与任务重试'),
              text: text(
                'Keeping the low-level ScaleBFM weights frozen, I learned small corrections from the difference between commanded and actual positions of both end effectors during approach and stable grasping. If the high-level planner proposed changing completion criteria, I compared the old and new criteria on the same observations and enabled the revision only on the next retry.',
                '保持底层 ScaleBFM 权重冻结，在接近和抓稳箱子的阶段，根据双手末端指令与实际位置的偏差学习小幅修正。若高层规划器提出修改完成条件，则用同一批观测比较新旧条件，到下一次重试时才启用修订。'
              )
            },
            {
              label: text(
                'Cross-engine evaluation harness and debugging',
                '跨引擎评测 Harness 与系统排障'
              ),
              text: text(
                'I isolated the cuRobo, GVHMR, Isaac Sim, and MuJoCo environments, enabling Unitree G1 with Revo2 / Dex3 dual dexterous hands to switch among 100+ mobile manipulation tasks on both simulation backends. I diagnosed and fixed three-stream rendering group errors in complex scenes, anatomical pelvis mapping errors, and repeated execution of references sharing an ID in the scheduler, and added offline regression checks.',
                '隔离 cuRobo、GVHMR、Isaac Sim 与 MuJoCo 环境，支持 Unitree G1（Revo2 / Dex3 双灵巧手）在双仿真后端 100+ 移动操作任务间切换评测；定位修复复杂场景三路渲染分组异常、解剖骨盆映射偏差及调度器同 ID 参考重复执行等缺陷，补充离线回归验证。'
              )
            },
            {
              label: text('Orin control bridge and monitoring console', 'Orin 板端控制桥与监控台'),
              text: text(
                'I developed atlas_g1_bridge, a C++17 control bridge using Unitree SDK2, CycloneDDS and LCM, with a 5 ms low-level keepalive and L2+B damping protection. I deployed the FP32 TensorRT policy. I connected remote SAM3 segmentation, local depth back-projection, and a web-based pause monitoring console.',
                '开发 C++17 桥接层 atlas_g1_bridge（Unitree SDK2 / CycloneDDS / LCM，5 ms 低层保活 + L2+B 阻尼防护）与 FP32 TensorRT 策略部署；打通远端 SAM3 分割与本地深度反投影及网页暂停监控台。'
              )
            }
          ],
          result: text(
            'Enabled multi-task switching across both simulation engines, 640×480 RGB-D recording, SAM3 / cuRobo integration, and simulated acceptance testing on the board. After Orin warm-up, median GPU policy inference time over 300 runs was 4.68 ms and the maximum CPU/GPU PD target difference was 7.75×10⁻⁷ rad. During a 3 s high-level pause, low-level commands continued at an average 5.07 ms interval. Complete diagnostic recordings were retained.',
            '打通双仿真引擎多任务切换、640×480 RGB-D 录制、SAM3 / cuRobo 联调与板端模拟验收（Orin 预热后，300 次 GPU 策略推理耗时中位数为 4.68 ms，CPU/GPU 的 PD 目标最大偏差为 7.75×10⁻⁷ rad。高层暂停 3 s 时，低层仍以平均 5.07 ms 周期发送命令），留存完整诊断录像。'
          ),
          links: [
            { label: text('Evaluation code', '评测代码'), href: agentHarness },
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
          id: 'robot-learning-data-pipeline',
          title: text(
            'Embodied Foundation Model Pretraining and Post-training Data Pipelines, Quality Control, and SONIC Cross-version Reuse',
            '具身基座模型预训练与后训练数据管线、质量治理与 SONIC 跨版本复用'
          ),
          date: '2026.08 — 2026.11',
          background: text(
            'Pretraining and post-training the company’s in-house manipulation foundation model md-wla required large volumes of high-quality, structured robot trajectories. Raw teleoperation data had inconsistent joint-motion styles, uneven spatial coverage, and no subtask boundaries. A SONIC controller upgrade also invalidated the action encodings in earlier hardware recordings, making the trajectories difficult to reuse.',
            '公司自研操作基座模型 md-wla 的预训练与后训练需要大规模、高质量、结构化的机器人轨迹数据，但原始遥操数据关节波动风格不一、空间覆盖不均且缺少子任务边界，同时底层 SONIC 控制器升级造成历史真机动作编码失效、难以复用。'
          ),
          summary: text(
            'I built data conversion and segmentation pipelines for internal foundation model pretraining and post-training, curated data by motion-curve style, developed SONIC cross-version action-semantic re-encoding tools, and generated first-person simulation observations and RX101 mobile pick-and-place trajectories with physical replay acceptance checks.',
            '负责面向内部基座模型预训练与后训练的数据转换切分流水线搭建、基于动作曲线风格的质量治理、SONIC 跨版本动作语义重编码工具开发，以及第一视角仿真观测生成、RX101 移动抓放轨迹合成与物理回放验收。'
          ),
          detail: [
            {
              label: text(
                'Pretraining and post-training conversion, coverage checks, and subtask segmentation',
                '预/后训练转换流水线、空间覆盖核验与 Subtask 切分'
              ),
              text: text(
                'I built an OSS-to-LeRobot batch conversion and ingestion validation pipeline for internal foundation model pretraining (about 20,000 hours of multi-task trajectories) and post-training (curated task data). I analyzed end-effector pose (EEF pos) distributions to verify coverage and identify collection blind spots, and used general-purpose models including GPT6 Astra, Gemini, and DeepSeek to automatically label subtasks and segment long trajectories.',
                '搭建 OSS 到 LeRobot 批量转换与入库校验流水线，分别用于内部基座模型预训练（约 2 万小时多任务轨迹）与后训练（筛选后的任务数据）；分析末端执行器位姿（EEF pos）分布核验覆盖范围并定位采集盲区，调用 GPT6 Astra、Gemini、DeepSeek 等通用模型自动标注数据中的 subtask 完成长程切分。'
              )
            },
            {
              label: text(
                'Data selection by joint-curve variation',
                '基于关节曲线波动风格的数据筛选'
              ),
              text: text(
                'Successive medicine-retrieval policies trained on 576, 833 and 1,047 unfiltered demonstrations showed little improvement on the real robot as the dataset grew. I compared joint curves with camera replays, selected demonstrations by drawer-opening path and grasp style, and included continuous target visibility and completion in one attempt in collection guidelines and manual review.',
                '取药任务先后用 576、833、1,047 条未筛选示范训练，增加数据后真机表现未见明显改善。对比关节曲线与相机回放，按开屉路径与抓取动作风格筛选示范，并将目标是否持续可见、动作是否一次完成纳入采集规范和人工审核。'
              )
            },
            {
              label: text('SONIC cross-version data reuse', 'SONIC 跨版本数据复用'),
              text: text(
                'I developed batch re-encoding and web replay tools. Keeping the original real-robot observations, I aligned robot state with the GMR reference window at each decision point and regenerated action tokens with the new encoder. I corrected joint order, velocity differences, and root orientation, checked 636 frames of real trajectories against the official C++ implementation, and reused 1,533 trajectories from 13 teleoperation tasks for SONIC v1.1.',
                '开发批量重编码与网页回放工具。保留真机原始观测，按每个决策时刻对齐机器人状态与 GMR 参考窗口，用新版编码器重新生成动作 token。修正关节顺序、速度差分和根朝向，用 636 帧真实轨迹核对官方 C++ 实现，为 SONIC v1.1 复用 13 类遥操任务的 1,533 条轨迹。'
              )
            },
            {
              label: text(
                'First-person observations and mobile manipulation synthesis',
                '第一视角观测与移动操作轨迹合成'
              ),
              text: text(
                'I reproduced one GRAIL tabletop grasping task and mounted a virtual wide-angle camera on the robot’s head in Isaac Lab to render first-person RGB-D. For RX101 mobile pick-and-place, I computed grasp and placement targets from object bounds and the placement area, used SONIC for approach and stopping, retargeted Kimodo-generated manipulation references to RX101, and optimized the right-arm trajectory from the actual stopped pose in simulation.',
                '复现 GRAIL 单个桌面抓取任务，在 Isaac Lab 为机器人头部加装虚拟广角相机，渲染第一视角 RGB-D。针对 RX101 移动抓放，根据物体边界和放置区域计算抓放目标，用 SONIC 执行接近与停步，将 Kimodo 生成的操作参考重定向到 RX101，再从仿真实际停稳的姿态优化右臂轨迹。'
              )
            },
            {
              label: text('Failure replay and sample acceptance', '失败回放与样本验收'),
              text: text(
                'In MuJoCo, I updated control at 50 Hz with 1 kHz integration. On grasp failure I recorded wrist, object, and robot poses and returned to offline optimization to correct the end-effector path. I accepted only samples with stable stance, no body-table collision, sustained bilateral contact within the ±15 N per-finger limit, and final placement in the target area. I saved observations, actions and contact states for deterministic replay of the original control sequence.',
                '在 MuJoCo 以 50 Hz 更新控制、1 kHz 积分。抓取失败时记录手腕、物体和机器人姿态，回到离线优化环节修正末端路径。仅收录站位稳定、无机身碰桌、在每指 ±15 N 力限内持续双侧夹持且物体最终进入目标区的样本，保存观测、动作与接触状态，按原控制序列确定性重放。'
              )
            }
          ],
          result: text(
            'Generated 3,000+ stationary tabletop manipulation trajectories and synthesized 200+ mobile manipulation trajectories in simulation. With 763 selected demonstrations, medicine retrieval reached 80%-90% success on hardware. A simpler bookshelf book-retrieval task used 303 selected demonstrations and reached nearly 100% hardware success. Delivered pretraining and post-training conversion, end-effector coverage analysis, subtask segmentation, and cross-version reuse tools, plus RX101 mobile pick-and-place samples accepted through physical replay.',
            '在仿真中生成 3,000+ 条原地桌面操作轨迹，并合成 200+ 条移动操作轨迹。使用 763 条筛选示范后，取药任务真机成功率达到 80%-90%。另一项较简单的书架取书任务使用 303 条筛选示范，真机成功率接近 100%。交付预训练与后训练数据转换、末端覆盖度分析、子任务切分及跨版本复用工具，以及通过物理回放验收的 RX101 移动抓放样本。'
          ),
          links: [
            {
              label: text(
                'Try SONIC batch relabeling (synthetic data, Chinese)',
                '体验 SONIC 批量重标注（合成数据）'
              ),
              href: 'https://relliant.github.io/motion-data-reuse-demo/#pipeline',
              kind: 'demo'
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
          id: 'wla-g1-deployment',
          title: text(
            'Reproduction, Evaluation, and Hardware Deployment of VLA / WAM Manipulation Foundation Models',
            'VLA / WAM 操作基座模型复现评测与真机应用部署'
          ),
          date: '2026.08 — 2026.11',
          background: text(
            'Deploying the in-house manipulation foundation model md-wla on the in-house RX humanoid and Unitree G1 required consistent comparisons against leading open-source VLA / WAM models to identify capability gaps, as well as solutions for cross-device deployment discontinuities and dexterous-hand communication faults.',
            '推进自研操作基座模型 md-wla 在自研人形 RX 与 Unitree G1 部署时，需要与主流开源 VLA / WAM 在同口径下对比以明确能力差距，并解决跨设备部署跳变与灵巧手通信故障。'
          ),
          summary: text(
            'I contributed to joint training and evaluation of the internal foundation model, independently reproduced multiple open-source VLA / WAM models for comparison, and handled migration from the in-house humanoid to G1, BrainCo Revo2 dexterous-hand adaptation, and the teleoperation data-collection pipeline.',
            '参与内部基座模型联合训练与评测，独立复现多款开源 VLA / WAM 横向对比，负责自研人形–G1 跨设备迁移、强脑 Revo2 灵巧手适配及遥操数采链路打通。'
          ),
          detail: [
            {
              label: text(
                'Baseline reproduction and comparative evaluation',
                '多基线复现与横向评测'
              ),
              text: text(
                'I contributed to training and evaluating the in-house md-wla (Qwen3.5-4B + Sana 600M) and OpenWAM. Initialized from pretrained weights, md-wla jointly updated its backbone, action head, and world-prediction head on trajectories containing SONIC action tokens, using 8 GPUs, a global batch size of 32, and 100,000 steps. I also reproduced DreamZero, π0.5, GR00T n1.7, and FastWAM for comparison.',
                '参与自研 md-wla（Qwen3.5-4B + Sana 600M）与 OpenWAM 的训练和评测。md-wla 从预训练权重初始化，在含 SONIC 动作 token 的轨迹上联合更新主干、动作头与世界预测头，8 卡全局批量 32，训练至 10 万步。另复现 DreamZero、π0.5、GR00T n1.7 和 FastWAM 作横向对比。'
              )
            },
            {
              label: text(
                'Cross-device migration to G1 and three-stream diagnostics',
                '自研人形–G1 跨设备迁移与三路诊断'
              ),
              text: text(
                'I connected the VLA planner → SONIC controller execution chain from the in-house humanoid to G1 and added RTC action prefixes to reduce discontinuities. I built a real-time console for camera footage and three dexterous-hand streams (measured / model-published / controller-published), diagnosed BrainCo Revo2 power and serial faults, and completed migration to G1 + Revo2 hardware.',
                '打通自研人形至 G1 的 VLA planner → SONIC controller 跨设备执行链，接入 RTC 动作前缀缓解跳变；搭建相机与灵巧手三路（实测 / 模型发布 / 控制器发布）实时监控台，排查强脑 Revo2 灵巧手供电与串口故障，完成 G1 + Revo2 真机适配迁移。'
              )
            },
            {
              label: text(
                'G1 + Revo2 teleoperation and magnetic interference mitigation',
                'G1 + Revo2 遥操采集链与抗磁干扰改造'
              ),
              text: text(
                'I built a teleoperation data-collection workflow using PICO, data gloves, dual-arm inverse kinematics (IK), and Revo2 hands, and established collection guidelines. After finding magnetic interference in the gloves, I switched to controller triggers for preset grasps and optimized the thumb–index two-finger grasp.',
                '搭建 PICO、数据手套、双臂逆运动学（IK）与 Revo2 灵巧手的遥操采集流程并制定采集规范；发现数据手套受磁干扰后，改用手柄扳机控制预设抓姿，再优化拇指与食指的两指抓握。'
              )
            }
          ],
          result: text(
            'Completed deployment and teleoperation data collection on G1 + Revo2 hardware.',
            '完成 G1 + Revo2 真机部署与遥操采集。'
          ),
          links: [
            { label: text('Deployment code', '部署代码'), href: wlaDeployment },
            {
              label: text('Runtime data flow (Chinese)', '推理与执行的数据流'),
              href: `${wlaDeployment}/blob/main/docs/md_wla_runtime_pipeline.md`
            },
            {
              label: text('Monitoring guide', '监控与诊断说明'),
              href: `${wlaDeployment}/blob/main/docs/md_wla_web_viewer.md`
            }
          ]
        }
      ]
    },
    {
      id: 'project-experience',
      label: text('Project Experience', '项目经历'),
      items: [
        {
          id: 'agentos-exhibition',
          title: text(
            'AgentOS Exhibition Tours and Stationary Grasping on a Full-size Humanoid',
            '基于 AgentOS 的全尺寸人形机器人展厅导览与原地抓取系统'
          ),
          date: '2025.10 — 2026.07',
          background: text(
            'For autonomous exhibition tours and designated-object grasping on the full-size Walker Tienkung (1.8 m tall, 65 kg, 30DoF), fixed scripts made it difficult to flexibly orchestrate navigation, perception, and manipulation, while direct trial and error on hardware was costly and posed safety risks.',
            '面向全尺寸 Walker Tienkung（身高 1.8 m、重 65 kg、30DoF）在展厅自主导览与指定物品抓取场景，传统固定脚本难以灵活编排导航、感知与操作流程，且直接真机试错成本与安全风险高。'
          ),
          summary: text(
            'I built the local AgentOS and execution harness, deployed a local large-model inference service, and packaged tour and grasping skills. I defined module interfaces and handled integration, Real2Sim validation, and hardware deployment.',
            '搭建本地 AgentOS 与执行 Harness，完成本地大模型推理服务部署与导览/抓取 Skills 封装。负责模块接口规范制定、各模块联调、Real2Sim 仿真验证及真机部署。'
          ),
          detail: [
            {
              label: text('Local large-model service and AgentOS', '本地大模型服务与 AgentOS'),
              text: text(
                'I deployed Qwen 27B locally on DGX Spark, exposed an inference API over the campus network, and built AgentOS with unified tool registration, state management, and skill orchestration.',
                '在 DGX Spark 上本地部署 Qwen 27B 并对外提供校园网推理 API，构建统一工具注册、状态管理与技能编排的 AgentOS。'
              )
            },
            {
              label: text(
                'Multimodal perception and planning skills',
                '多模态感知与规划 Skills 封装'
              ),
              text: text(
                'Within the harness, I packaged Nav2 / SLAM and ArUco-assisted localization as tour skills, connecting autonomous movement, exhibit recognition and narration, and dual-arm gestures. I packaged SAM3, DINOv2, cuRobo, and MoveIt 2 perception and planning skills, using camera calibration and TF transforms for stationary target localization and dual-arm grasping.',
                '在 Harness 内封装 Nav2 / SLAM 与 ArUco 辅助定位导览 Skills，打通自主移动、展品识别讲解与双臂手势交互；封装 SAM3、DINOv2、cuRobo 与 MoveIt 2 感知规划 Skills，结合相机标定与 TF 坐标变换实现原地目标定位与双臂抓取。'
              )
            },
            {
              label: text(
                'Cross-module integration and Real2Sim validation',
                '跨模块协作联调与 Real2Sim 验证'
              ),
              text: text(
                'I defined unified skill interfaces for AgentOS and the navigation, perception, and planning modules and advanced end-to-end integration. I built an Isaac Sim Real2Sim environment with ZMQ / ROS 2 interfaces matching the robot, following a simulation-first validation and hardware deployment workflow.',
                '制定 AgentOS 与导航、感知、规划模块的统一 Skills 接口规范并推进端到端联调；基于 Isaac Sim 搭建与真机一致的 ZMQ / ROS 2 Real2Sim 环境，执行“先仿真验证、再真机部署”流程。'
              )
            }
          ],
          result: text(
            'Together with the team, I completed exhibition tours and designated-object grasping on a 1.8 m full-size humanoid. On the same platform, I built a PICO / LeRobot demonstration-collection workflow, guided training and hardware deployment of an ACT pick-and-place routine, and delivered example code and teaching materials.',
            '与团队共同在 1.8 m 全尺寸人形真机完成展厅导览与指定物体抓取。在同一平台搭建 PICO / LeRobot 示范采集流程，指导 ACT 抓取放置例程的训练与真机部署，交付示例代码与配套教材。'
          ),
          links: []
        }
      ]
    },
    {
      id: 'research-results',
      label: text('Research', '科研成果'),
      items: [
        {
          id: 'compwam',
          title: text(
            'CompWAM: Composing Multiple WAM Skills for Long-horizon Loco-manipulation (Sole First Author, Submitted to RSS 2027)',
            'CompWAM：面向长程移动操作的多 WAM 技能组合框架（独立第一作者，RSS 2027 在投）'
          ),
          date: '2026.08 — 2026.11',
          background: text(
            'A task-specific world action model (WAM) excels at local manipulation, but in long-horizon continuous carrying, the stance, contact, and field of view at the end of one skill determine whether the next object is visible and reachable. Such models cannot independently decide skill selection, preparatory whole-body stance adjustments, or task termination.',
            '单一任务专用世界动作模型（WAM）擅长局部操作，但在长程连续搬运场景中，上一技能结束时的站位、接触与视野直接决定后续物体是否可见可达，模型无法自主决策技能选择、全身前置站姿调整与任务终止。'
          ),
          summary: text(
            'As sole first author, I led the design of the CompWAM hierarchical RL framework, implementation of multi-skill distillation, integration of the underlying BFM, and construction of 50 Hz continuous-handoff evaluations in Isaac Sim.',
            '独立一作，主导 CompWAM 分层 RL 框架设计、多技能蒸馏实现、底层 BFM 接入及 Isaac Sim 50 Hz 连续交接评测搭建。'
          ),
          detail: [
            {
              label: text('Support-gated teacher distillation', '支持域门控教师蒸馏'),
              text: text(
                'Teachers and student share a frozen visual encoder. For each skill, I calibrated the threshold using the 95th percentile of nearest-neighbor distances between different demonstrations. Teacher actions are accepted only when both current visual features and proprioceptive state fall within demonstration coverage, allowing one student policy to learn from multiple WAMs while avoiding unreliable supervision in unfamiliar stances.',
                '教师与学生共享冻结视觉编码器。对每项技能，用不同示范之间最近邻距离的第 95 百分位校准阈值。仅当当前视觉特征与本体状态均在示范覆盖范围内时采纳教师动作，使同一个学生策略能从多个 WAM 学习，并避开陌生站位下失准的监督信号。'
              )
            },
            {
              label: text(
                'Whole-body coordination and high-level skill selection',
                '全身协调控制与高层技能选择'
              ),
              text: text(
                'I used SAC to propagate final pick-and-place outcomes back to earlier approach, turning, and stance adjustments, AMP to constrain gait, and an ATOM-trained BFM to coordinate the legs, torso, and arms. A high-level Double-Q selector learns from full-episode returns and uses observation history to decide when to inspect occluded areas, which skill to invoke, and when to stop.',
                '用 SAC 将取放的最终结果反馈到此前的靠近、转身和站姿调整，用 AMP 约束步态，由 ATOM 训练的 BFM 协调下肢、躯干与双臂。高层 Double-Q 选择器按整回合回报学习，依据观测历史决定何时查看遮挡区域、调用哪项技能以及何时停止。'
              )
            }
          ],
          result: text(
            'In Isaac Sim, I built three 90 s continuous-handoff evaluations at 50 Hz for placing an apple in a drawer, carrying a basket with both hands and plating fruit from a tabletop. The robot’s pose, contacts and policy memory carry across skill changes so that handoff success and premature stopping can be measured. The compact policy runs onboard without online WAM calls or diffusion generation. I submitted the paper to RSS 2027 as sole first author.',
            '在 Isaac Sim 构建抽屉放苹果、双手送篮、桌面水果装盘三类 90 s / 50 Hz 连续交接评测（保留姿态、接触与记忆，统计交接成功率与提前停止）；形成端侧无需在线调用重型 WAM 或扩散生成的紧凑方案，独立一作投稿 RSS 2027。'
          ),
          publication: {
            title:
              'CompWAM: Learning to Compose Humanoid Skills from Task-Specialized World Action Models',
            status: text(
              'Sole first author · Submitted to RSS 2027',
              '独立第一作者 · RSS 2027 在投'
            )
          },
          links: []
        },
        {
          id: 'deployment-of-a-full-body-motion-control-algorithm-for-humanoid-robots',
          featuredFilmProjectId: 'atom-pico-teleoperation',
          title: text(
            'ATOM: Full-size Humanoid Behavior Foundation Model and Real-time Whole-body Teleoperation (First Author, Submitted to IEEE RA-L)',
            'ATOM：全尺寸人形行为基础模型与实时全身遥操作（第一作者，IEEE RA-L 在投）'
          ),
          date: '2026.01 — 2026.07',
          background: text(
            'High-frequency noise from motion retargeting and instability in early policies can cause difficulty to be misjudged and hardware oscillations, affecting zero-shot tracking and teleoperation of general skills on full-size humanoids.',
            '动作重定向高频噪声与初期策略不稳定易引发难度误判与真机震荡，影响全尺寸人形通用技能的零样本跟踪与遥操。'
          ),
          summary: text(
            'As first author, I independently adapted motion retargeting for the 30DoF Walker Tienkung, trained the behavior foundation model (BFM), deployed it through Sim2Sim / Sim2Real, and extended it for real-time PICO whole-body teleoperation.',
            '第一作者，独立完成 30DoF Walker Tienkung 动作重定向适配、行为基础模型（BFM）训练、Sim2Sim / Sim2Real 真机部署与 PICO 实时全身遥操扩展。'
          ),
          detail: [
            text(
              'I reproduced baselines including TWIST2, Gear SONIC, and BeyondMimic and extended GMR to support NPZ, BVH, and FBX motion references. I filtered high-frequency reference-trajectory noise with FFT and trained the BFM in Isaac Gym using a frequency-domain curriculum, PPO + AMP, and teacher–student distillation. Online PICO teleoperation buffers 10 future reference frames. When the robot could not lift its leg during stepping, I replayed the same input in MuJoCo, traced the issue to PD gain differences after serial-to-parallel ankle mapping, and restored gait tracking by retuning ankle and hip gains.',
              '复现 TWIST2、Gear SONIC、BeyondMimic 等基线，扩展 GMR 以支持 NPZ、BVH、FBX 格式的动作参考。用 FFT 过滤参考轨迹的高频噪声，结合频域课程、PPO + AMP 与教师–学生蒸馏，在 Isaac Gym 训练 BFM。PICO 在线遥操缓存 10 帧未来参考。针对真机迈步时无法抬腿的问题，在 MuJoCo 回放同段输入，定位到并联踝串并联映射后的 PD 增益差异，重调踝、髋增益后恢复步态跟随。'
            )
          ],
          result: text(
            'I demonstrated zero-shot reference trajectory tracking, stable walking and real-time whole-body teleoperation on the 1.8 m, 30-DoF humanoid. I submitted the paper to IEEE RA-L as first author.',
            '在 1.8 m、30DoF 全尺寸真机实现参考轨迹零样本跟踪、稳定行走与实时全身遥操演示，一作论文 IEEE RA-L 在投。'
          ),
          publication: {
            title:
              'ATOM: A Training Framework for Humanoid Behavior Foundation Models with Imperfect Data',
            status: text('First author · Submitted to IEEE RA-L', '第一作者 · IEEE RA-L 在投'),
            cover: publicationCover
          },
          links: [
            { label: text('ROS 2 deployment code', 'ROS 2 部署代码'), href: atomLinks.deployment },
            {
              label: text('DOI record (DataCite)', 'DOI 登记（DataCite）'),
              href: atomLinks.doiRecord
            },
            {
              label: text(
                'Preprint (ResearchGate, may require sign-in)',
                '预印本（ResearchGate，可能需要登录）'
              ),
              href: atomLinks.preprint
            },
            {
              label: text('Watch PICO teleoperation on hardware', '观看 PICO 真机遥操作'),
              href: '#atom-pico-teleoperation-films'
            }
          ]
        }
      ]
    },
    {
      id: 'more-projects-title',
      label: text('Additional Work and Demos', '补充作品与演示'),
      supplementary: true,
      items: getAdditionalProjects(lang)
    }
  ]
}
