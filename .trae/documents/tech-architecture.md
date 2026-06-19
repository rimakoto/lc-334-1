## 1. 架构设计

```mermaid
flowchart TD
    A["前端展示层"] --> B["3D场景层"]
    A --> C["UI控制层"]
    B --> D["茶杯模型组件"]
    B --> E["茶汤液面组件"]
    B --> F["热气粒子系统"]
    B --> G["光照与环境"]
    C --> H["茶类选择器"]
    C --> I["状态管理(Zustand)"]
    I --> D
    I --> E
    I --> F
    F --> J["鼠标交互检测"]
    J --> K["粒子扰动计算"]
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **3D引擎**：Three.js + @react-three/fiber + @react-three/drei + @react-three/postprocessing
- **样式方案**：Tailwind CSS@3
- **状态管理**：Zustand
- **初始化工具**：vite-init (react-ts模板)
- **后端**：无

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| / | 3D茶杯主场景页面 |

## 4. 核心组件设计

### 4.1 组件层级

```
App
├── TeaCupScene (3D画布容器)
│   ├── CameraController (摄像机控制)
│   ├── LightingSetup (光照设置)
│   ├── TeaCupModel (茶杯3D模型)
│   │   ├── CupBody (杯身)
│   │   ├── CupHandle (杯把手)
│   │   └── TeaSurface (茶汤液面)
│   ├── SteamParticles (热气粒子系统)
│   └── PostEffects (后处理效果)
└── TeaSelector (茶类选择UI)
```

### 4.2 状态管理

```typescript
interface TeaStore {
  teaType: 'black' | 'green' | 'floral'
  setTeaType: (type: 'black' | 'green' | 'floral') => void
  mousePosition: { x: number; y: number; z: number }
  setMousePosition: (pos: { x: number; y: number; z: number }) => void
  isMouseNearCup: boolean
  setIsMouseNearCup: (near: boolean) => void
}
```

### 4.3 茶类配置数据

```typescript
interface TeaConfig {
  id: 'black' | 'green' | 'floral'
  name: string
  cupColor: string
  teaColor: string
  steamColor: string
  steamSpeed: number
  steamSize: number
  steamDensity: number
  steamSpin: number
}
```

### 4.4 热气粒子系统设计

- 粒子从茶汤液面随机位置生成
- 每个粒子有位置(x,y,z)、速度、生命周期、透明度属性
- 粒子向上运动，同时加入横向微弱随机偏移模拟空气扰动
- 透明度随生命周期递减，到顶部自然消散
- 鼠标距离检测：计算鼠标3D坐标与杯口的距离，近时给粒子施加径向排斥力
- 使用 InstancedMesh + BufferGeometry 优化大量粒子渲染性能
- 粒子使用自定义着色器实现软边缘和透明度渐变

### 4.5 鼠标交互方案

- 使用 @react-three/drei 的 useThree 获取鼠标射线
- Raycaster 将鼠标位置投射到杯口平面上获取3D坐标
- 计算粒子与鼠标3D坐标的距离
- 距离小于阈值时，给粒子施加远离鼠标方向的力
- 力的大小与距离成反比，营造自然的扰动效果

## 5. 关键技术点

1. **茶杯建模**：使用 LatheGeometry 旋转生成杯身，TorusGeometry 生成把手，手工拼合
2. **茶汤效果**：半透明 MeshPhysicalMaterial，带 transmission 和 roughness，模拟液体质感
3. **热气粒子**：InstancedMesh + 自定义 ShaderMaterial，顶点着色器控制位移，片元着色器控制透明度
4. **交互扰动**：每帧更新粒子的偏移量，根据鼠标3D位置施加力场
5. **茶类切换**：Zustand状态变更触发材质颜色、粒子参数的平滑过渡（lerp插值）
6. **后处理**：Bloom增强热气发光感，Vignette暗角增强沉浸感
