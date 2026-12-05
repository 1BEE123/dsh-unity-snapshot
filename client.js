window.__ModuleLoader__.load({
  id: '@local/unity-snapshot',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React

    const NS = 'unitySnapshot'
    const PANEL_ID = 'unity-snapshot'
    const BRIDGE_KEY = 'dsh.unity-snapshot.transport.v2'
    const PROXY_BASE = '/dsh-unity-snapshot'
    const DIRECT_BRIDGE = 'http://127.0.0.1:17777'
    const DEFAULT_BRIDGE = PROXY_BASE

    const zh = {
      panel: 'Unity 快照',
      title: 'Unity 参数快照',
      subtitle: '保存、存档并一键恢复场景对象参数与对象引用',
      connected: '已连接',
      offline: '未连接',
      checking: '检测中',
      refresh: '刷新',
      settings: '桥接设置',
      saveCurrent: '保存当前状态',
      archiveCurrent: '另存为版本',
      retry: '重试',
      apply: '一键应用',
      update: '更新',
      delete: '删除',
      export: '导出',
      inspect: '查看',
      close: '关闭',
      cancel: '取消',
      confirm: '确认',
      onlineTitle: '当前 Unity 工程',
      offlineTitle: '等待 Unity 桥接',
      offlineBody: '在 Unity 工程中安装桥接包并保持编辑器打开，面板会自动连接。',
      step1: '把 unity/Packages/com.dsh.unity-snapshot 复制到 Unity 工程的 Packages 目录。',
      step2: '回到 Unity，等待脚本编译完成；桥接会自动监听 127.0.0.1:17777。',
      step3: '保持编辑器打开，点击重试。菜单 Tools > DSH 快照 也可手动操作。',
      bridgeUrl: '桥接地址',
      bridgeMode: '连接方式',
      diagnostics: '连接诊断',
      pageOrigin: '页面来源',
      transport: '连接方式',
      modeProxy: 'DSH 本机代理',
      modeDirect: '直连桥接',
      copyDiagnostics: '复制诊断信息',
      diagnosticsCopied: '诊断信息已复制',
      bridgeProxyHint: '默认通过 DSH 本机代理连接，自动绕过浏览器跨域限制。高级用户可改为直连 http://127.0.0.1:17777。',
      bridgeUrlRequired: '请填写 /dsh-unity-snapshot（推荐）或 http://127.0.0.1:17777。',
      toastConnected: '已连接 Unity 桥接',
      project: '工程',
      scene: '场景',
      unity: 'Unity',
      objects: '对象',
      components: '组件',
      references: '引用',
      scripts: '脚本 GUID',
      snapshots: '存档',
      currentTitle: '当前调试版本',
      currentEmpty: '还没有保存当前参数',
      currentEmptyBody: '先在 Unity 中调好参数，然后点击「保存当前状态」。',
      archives: '参数存档',
      archiveEmpty: '还没有版本',
      archiveEmptyBody: '点击「另存为版本」把当前调好的参数保存为一个可回滚的版本。',
      saveTitle: '保存当前参数',
      saveName: '版本名称',
      saveNote: '备注',
      saveSelection: '仅保存当前选中的对象',
      saveHint: '会写入 DSH_Snapshots/current.json。每次应用前还会自动备份。',
      archiveTitle: '另存为版本',
      archiveAction: '创建版本',
      nameRequired: '请填写存档名称。',
      applyTitle: '恢复参数',
      applyBody: '将用这个版本覆盖当前场景中的参数与对象引用。',
      applyBackup: '应用前自动备份当前状态到 DSH_Snapshots/backups。',
      applySaveScene: '应用后保存场景 / 预制体',
      sceneMismatch: '快照场景与当前场景不同：{snapshot} → {current}。只会应用仍能按 GlobalObjectId 或层级路径找到的对象。',
      applyAction: '恢复并覆盖',
      applying: '正在应用…',
      applyDone: '已应用 {objects} 个对象、{components} 个组件、{props} 个属性',
      applyDonePartial: '应用完成，但有未恢复项',
      applyWarnings: '{count} 条警告',
      applySaved: '场景 / 预制体已保存。',
      unresolved: '未解析引用',
      missingSummary: '缺失对象 {objects} 个，缺失组件 {components} 个，缺失属性 {properties} 个',
      prefabMismatch: '当前编辑模式与快照不匹配：请在快照对应的场景或预制体编辑模式中应用。',
      updateTitle: '覆盖版本',
      updateBody: '用当前场景状态覆盖这个版本？当前参数会重新抓取，版本 id 保持不变。',
      updateAction: '覆盖版本',
      deleteTitle: '删除版本',
      deleteBody: '版本会移到 DSH_Snapshots/trash，可在工程中手动恢复。',
      deleteAction: '移到回收站',
      detailTitle: '快照内容',
      searchArchives: '搜索存档名称、备注或场景…',
      searchObjects: '搜索对象或组件…',
      searchHint: '试试其他关键词，或清空搜索。',
      noMatches: '没有匹配项',
      property: '属性',
      value: '值',
      reference: '引用',
      missing: '缺失',
      created: '创建',
      updated: '更新',
      note: '备注',
      size: '大小',
      toastSaved: '已保存当前参数',
      toastArchived: '已创建存档',
      toastApplied: '已应用快照',
      toastUpdated: '存档已更新',
      toastDeleted: '存档已移到回收站',
      toastRefreshed: '已刷新',
      errorTitle: '操作失败',
      offlineHint: 'Unity 未连接，操作不可用。',
      settingsTitle: '桥接设置',
      settingsHint: '默认通过 DSH 本机代理连接 Unity 的 17777 端口；只有排查问题时才需要改成直连地址。',
      saveSettings: '保存并重连',
      copyPath: '复制工程路径',
      copied: '已复制',
      selectionOnly: '仅选中对象',
      currentBadge: '当前',
      archiveBadge: '存档',
      noNote: '无备注',
      loading: '加载中…',
      unknown: '未知',
      dirty: '有未保存修改',
      prefabStage: '预制体模式',
      disabled: '已禁用',
      inactive: '未激活',
      scriptsTitle: '脚本清单',
      warningsTitle: '警告',
      showAll: '显示全部',
      objectCountLimited: '仅显示前 80 个对象，可用搜索缩小范围。',
      flow1: '调好参数',
      flow2: '保存 / 存档',
      flow3: '改代码后一键恢复',
      savedAt: '保存于',
      currentApplyHint: '重新应用最近一次保存的参数',
      panelHint: '保存当前 Unity 场景的参数和对象引用，改代码后一键恢复。',
      inspectHint: '查看对象、组件和引用',
      exportHint: '下载 JSON 快照',
      deleteHint: '移到回收站',
      updateHint: '用当前场景覆盖这个版本',
      bridgeOnline: '桥接在线',
      bridgeVersion: '桥接版本',
      snapshotCount: '存档数量',
      noCurrent: '尚未保存',
      timeline: '版本时间线',
      today: '今天',
      yesterday: '昨天',
      earlier: '更早',
      justNow: '刚刚',
      minutesAgo: '分钟前',
      hoursAgo: '小时前',
      daysAgo: '天前',
      pinned: '已置顶',
      pin: '置顶',
      unpin: '取消置顶',
      moreActions: '更多操作',
      restore: '恢复',
      restoreCurrent: '恢复当前',
      viewDetails: '查看内容',
      overviewTab: '概览',
      objectsTab: '对象',
      referencesTab: '引用',
      scriptsTab: '脚本',
      noReferences: '没有记录到对象引用',
      noScripts: '没有记录到脚本',
      referenceRecorded: '已记录',
      referenceMissingTarget: '未记录目标',
      referenceHint: '引用能否解析，以恢复结果为准。',
      sessionApplied: '本次会话已恢复',
      savedState: '已保存',
      notSavedState: '尚未保存当前参数',
      sceneModified: '场景有未保存修改',
      sceneClean: '场景没有未保存修改',
      bridgePathCopied: '桥接包路径已复制',
      copyBridgePath: '复制包路径',
      connectSteps: '连接步骤',
      moreMenu: '更多操作',
      health: '健康',
      appliedAt: '恢复于',
      containerPanel: '快照收纳',
      containerTitle: '快照收纳',
      containerGraph: '关系图',
      containerCurrent: '当前快照',
      containerNoCurrent: '当前没有工作快照',
      containerNoCurrentBody: '请先在 Unity 快照面板点击「保存当前状态」，再查看收纳。',
      containerRefresh: '刷新当前快照',
      containerLoading: '正在读取当前快照…',
      containerGroups: '根分组',
      containerSelectHint: '选择一个对象，查看它的组件、引用和脚本。',
      containerOpenGraph: '在关系图中查看',
      containerAggregate: '聚合图',
      containerObjectsLevel: '组内对象',
      containerFocusLevel: '焦点图',
      containerAllGroups: '全部根分组',
      containerBack: '返回',
      containerShowScripts: '脚本节点',
      containerShowAssets: '资源节点',
      containerHops1: '1 跳',
      containerHops2: '2 跳',
      containerReverse: '反向引用',
      containerHideIsolated: '隐藏孤立',
      containerEdgeAll: '全部引用',
      containerEdgeObject: '对象引用',
      containerEdgeAsset: '资源引用',
      containerScriptFilter: '全部脚本',
      containerOutgoing: '出向引用',
      containerIncoming: '入向引用',
      containerNoComponents: '没有组件',
      containerNoRefs: '没有记录到引用',
      containerObjectNode: '对象',
      containerScriptNode: '脚本 GUID',
      containerAssetNode: '资源',
      containerGroupNode: '根分组',
      containerNoMatches: '没有匹配的对象',
      containerUnresolved: '未解析',
      containerObjectRefs: '对象引用',
      containerAssetRefs: '资源引用',
      clearSearch: '清空',
      containerBackToTimeline: '返回时间线',
      containerOnlySelectedEdges: '仅选中关系',
    }

    const en = {
      panel: 'Unity snapshots',
      title: 'Unity parameter snapshots',
      subtitle: 'Save, archive, and restore scene parameters and object references in one click',
      connected: 'Connected',
      offline: 'Offline',
      checking: 'Checking',
      refresh: 'Refresh',
      settings: 'Bridge settings',
      saveCurrent: 'Save current state',
      archiveCurrent: 'Save as version',
      retry: 'Retry',
      apply: 'Apply',
      update: 'Update',
      delete: 'Delete',
      export: 'Export',
      inspect: 'Inspect',
      close: 'Close',
      cancel: 'Cancel',
      confirm: 'Confirm',
      onlineTitle: 'Current Unity project',
      offlineTitle: 'Waiting for the Unity bridge',
      offlineBody: 'Install the bridge package in your Unity project and keep the editor open; the panel connects automatically.',
      step1: 'Copy unity/Packages/com.dsh.unity-snapshot into the Unity project Packages folder.',
      step2: 'Return to Unity and wait for compilation; the bridge listens on 127.0.0.1:17777.',
      step3: 'Keep the editor open and select Retry. The Tools > DSH snapshots menu also works.',
      bridgeUrl: 'Bridge URL',
      bridgeMode: 'Connection',
      diagnostics: 'Connection diagnostics',
      pageOrigin: 'Page origin',
      transport: 'Transport',
      modeProxy: 'DSH Host proxy',
      modeDirect: 'Direct bridge',
      copyDiagnostics: 'Copy diagnostics',
      diagnosticsCopied: 'Diagnostics copied',
      bridgeProxyHint: 'By default the panel uses the DSH same-origin proxy, which avoids browser CORS restrictions. Advanced users can connect directly to http://127.0.0.1:17777.',
      bridgeUrlRequired: 'Enter /dsh-unity-snapshot (recommended) or http://127.0.0.1:17777.',
      toastConnected: 'Connected to the Unity bridge',
      project: 'Project',
      scene: 'Scene',
      unity: 'Unity',
      objects: 'Objects',
      components: 'Components',
      references: 'References',
      scripts: 'Script GUIDs',
      snapshots: 'Snapshots',
      currentTitle: 'Current working snapshot',
      currentEmpty: 'No current parameters saved yet',
      currentEmptyBody: 'Tune the scene in Unity, then select Save current state.',
      archives: 'Archived parameters',
      archiveEmpty: 'No versions yet',
      archiveEmptyBody: 'Select Save as version to keep the tuned parameters as a restorable version.',
      saveTitle: 'Save current parameters',
      saveName: 'Version name',
      saveNote: 'Note',
      saveSelection: 'Only selected scene objects',
      saveHint: 'Writes DSH_Snapshots/current.json. Every apply is backed up first.',
      archiveTitle: 'Save as version',
      archiveAction: 'Create version',
      nameRequired: 'Enter an archive name.',
      applyTitle: 'Restore parameters',
      applyBody: 'This version will overwrite parameters and object references in the current scene.',
      applyBackup: 'The current state is backed up to DSH_Snapshots/backups before applying.',
      applySaveScene: 'Save the scene / prefab after applying',
      sceneMismatch: 'The snapshot scene differs from the current scene: {snapshot} → {current}. Only objects found by GlobalObjectId or hierarchy path are applied.',
      applyAction: 'Restore and overwrite',
      applying: 'Applying…',
      applyDone: 'Applied {objects} objects, {components} components, and {props} properties',
      applyDonePartial: 'Applied with unresolved items',
      applyWarnings: '{count} warnings',
      applySaved: 'The scene / prefab was saved.',
      unresolved: 'Unresolved refs',
      missingSummary: 'Missing {objects} objects, {components} components, {properties} properties',
      prefabMismatch: 'The current editor mode does not match the snapshot. Apply it in the scene or prefab mode it was captured from.',
      updateTitle: 'Overwrite version',
      updateBody: 'Overwrite this version with the current scene? The version id stays the same.',
      updateAction: 'Overwrite version',
      deleteTitle: 'Delete version',
      deleteBody: 'The version moves to DSH_Snapshots/trash and can be restored from the project.',
      deleteAction: 'Move to trash',
      detailTitle: 'Snapshot contents',
      searchArchives: 'Search archive names, notes, or scenes…',
      searchObjects: 'Search objects or components…',
      searchHint: 'Try another keyword, or clear the search.',
      noMatches: 'No matches',
      property: 'Property',
      value: 'Value',
      reference: 'Reference',
      missing: 'Missing',
      created: 'Created',
      updated: 'Updated',
      note: 'Note',
      size: 'Size',
      toastSaved: 'Current parameters saved',
      toastArchived: 'Archive created',
      toastApplied: 'Snapshot applied',
      toastUpdated: 'Archive updated',
      toastDeleted: 'Archive moved to trash',
      toastRefreshed: 'Refreshed',
      errorTitle: 'Operation failed',
      offlineHint: 'Unity is offline; actions are unavailable.',
      settingsTitle: 'Bridge settings',
      settingsHint: 'By default the panel reaches Unity port 17777 through the DSH Host proxy; change this only when diagnosing.',
      saveSettings: 'Save and reconnect',
      copyPath: 'Copy project path',
      copied: 'Copied',
      selectionOnly: 'Selection only',
      currentBadge: 'Current',
      archiveBadge: 'Archive',
      noNote: 'No note',
      loading: 'Loading…',
      unknown: 'Unknown',
      dirty: 'Unsaved changes',
      prefabStage: 'Prefab mode',
      disabled: 'Disabled',
      inactive: 'Inactive',
      scriptsTitle: 'Scripts',
      warningsTitle: 'Warnings',
      showAll: 'Show all',
      objectCountLimited: 'Showing the first 80 objects; search to narrow the list.',
      flow1: 'Tune',
      flow2: 'Save / archive',
      flow3: 'Restore after code edits',
      savedAt: 'Saved',
      currentApplyHint: 'Re-apply the most recent saved parameters',
      panelHint: 'Save Unity scene parameters and object references, then restore them after code edits.',
      inspectHint: 'Inspect objects, components, and references',
      exportHint: 'Download the JSON snapshot',
      deleteHint: 'Move to trash',
      updateHint: 'Overwrite this version with the current scene',
      bridgeOnline: 'Bridge online',
      bridgeVersion: 'Bridge version',
      snapshotCount: 'Archives',
      noCurrent: 'Not saved yet',
      timeline: 'Version timeline',
      today: 'Today',
      yesterday: 'Yesterday',
      earlier: 'Earlier',
      justNow: 'just now',
      minutesAgo: 'minutes ago',
      hoursAgo: 'hours ago',
      daysAgo: 'days ago',
      pinned: 'Pinned',
      pin: 'Pin',
      unpin: 'Unpin',
      moreActions: 'More actions',
      restore: 'Restore',
      restoreCurrent: 'Restore current',
      viewDetails: 'View contents',
      overviewTab: 'Overview',
      objectsTab: 'Objects',
      referencesTab: 'References',
      scriptsTab: 'Scripts',
      noReferences: 'No object references recorded',
      noScripts: 'No scripts recorded',
      referenceRecorded: 'Recorded',
      referenceMissingTarget: 'No target recorded',
      referenceHint: 'Whether a reference resolves is confirmed by the restore result.',
      sessionApplied: 'Restored in this session',
      savedState: 'Saved',
      notSavedState: 'Current parameters are not saved',
      sceneModified: 'Scene has unsaved changes',
      sceneClean: 'Scene has no unsaved changes',
      bridgePathCopied: 'Bridge package path copied',
      copyBridgePath: 'Copy package path',
      connectSteps: 'Connection steps',
      moreMenu: 'More actions',
      health: 'Health',
      appliedAt: 'Restored',
      containerPanel: 'Snapshot container',
      containerTitle: 'Snapshot container',
      containerGraph: 'Relation graph',
      containerCurrent: 'Current snapshot',
      containerNoCurrent: 'No current working snapshot',
      containerNoCurrentBody: 'Save the current state in the Unity snapshots panel first.',
      containerRefresh: 'Refresh current snapshot',
      containerLoading: 'Reading the current snapshot…',
      containerGroups: 'root groups',
      containerSelectHint: 'Select an object to inspect its components, references, and scripts.',
      containerOpenGraph: 'Open in graph',
      containerAggregate: 'Clusters',
      containerObjectsLevel: 'Objects',
      containerFocusLevel: 'Focus',
      containerAllGroups: 'All root groups',
      containerBack: 'Back',
      containerShowScripts: 'Script nodes',
      containerShowAssets: 'Asset nodes',
      containerHops1: '1 hop',
      containerHops2: '2 hops',
      containerReverse: 'Incoming',
      containerHideIsolated: 'Hide isolated',
      containerEdgeAll: 'All references',
      containerEdgeObject: 'Object references',
      containerEdgeAsset: 'Asset references',
      containerScriptFilter: 'All scripts',
      containerOutgoing: 'Outgoing references',
      containerIncoming: 'Incoming references',
      containerNoComponents: 'No components',
      containerNoRefs: 'No references recorded',
      containerObjectNode: 'Object',
      containerScriptNode: 'Script GUID',
      containerAssetNode: 'Asset',
      containerGroupNode: 'Root group',
      containerNoMatches: 'No matching objects',
      containerUnresolved: 'Unresolved',
      containerObjectRefs: 'Object refs',
      containerAssetRefs: 'Asset refs',
      clearSearch: 'Clear',
      containerBackToTimeline: 'Back to timeline',
      containerOnlySelectedEdges: 'Selected only',
    }

    const STYLE = `
.dsh-us-page{box-sizing:border-box;height:100%;min-height:100%;overflow:auto;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:calc(var(--dsh-frame-top-clearance,0px) + 28px) 36px 72px;font-family:inherit}
.dsh-us-page *{box-sizing:border-box}
.dsh-us-shell{width:100%;max-width:1120px;margin:0 auto}
.dsh-us-header{display:flex;align-items:flex-start;justify-content:space-between;gap:24px;margin-bottom:22px}
.dsh-us-heading{min-width:0}
.dsh-us-eyebrow{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:650;letter-spacing:.12em;text-transform:uppercase;margin-bottom:9px}
.dsh-us-title{margin:0;font-size:26px;line-height:1.2;font-weight:680;letter-spacing:-.025em}
.dsh-us-sub{margin-top:7px;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.5}
.dsh-us-header-tools{display:flex;align-items:center;gap:8px;flex:0 0 auto;padding-top:2px}
.dsh-us-status{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 11px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
.dsh-us-status:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-us-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-success-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent)}
.dsh-us-status.is-offline .dsh-us-dot{background:var(--dsw-alias-state-warn-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 16%,transparent)}
.dsh-us-status.is-checking .dsh-us-dot{background:var(--dsw-alias-state-idle-primary);box-shadow:none}
.dsh-us-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.dsh-us-icon-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-us-icon-btn.is-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary)}
.dsh-us-icon-btn:disabled{opacity:.45;cursor:default}
.dsh-us-flow-strip{display:flex;align-items:center;flex-wrap:wrap;gap:2px;margin:0 0 18px;padding:5px 7px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);width:fit-content;max-width:100%}
.dsh-us-flow-step{display:flex;align-items:center;gap:7px;padding:3px 6px;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.2;white-space:nowrap}
.dsh-us-flow-num{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:700;font-variant-numeric:tabular-nums}
.dsh-us-flow-step.is-active .dsh-us-flow-num{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-on-color)}
.dsh-us-flow-step.is-active .dsh-us-flow-label{color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-us-flow-sep{display:inline-flex;align-items:center;color:var(--dsw-alias-label-tertiary);opacity:.55;padding:0 1px}
.dsh-us-hero{position:relative;display:flex;align-items:stretch;justify-content:space-between;gap:24px;padding:24px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:linear-gradient(135deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));overflow:hidden}
.dsh-us-hero::after{content:"";position:absolute;inset:auto -60px -110px auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,transparent),transparent 68%);pointer-events:none}
.dsh-us-hero-main{min-width:0;position:relative;z-index:1}
.dsh-us-hero-kicker{display:flex;align-items:center;gap:7px;color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:650;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px}
.dsh-us-hero h2{margin:0;font-size:22px;line-height:1.25;font-weight:660;letter-spacing:-.015em;overflow-wrap:anywhere}
.dsh-us-path{margin-top:7px;color:var(--dsw-alias-label-tertiary);font-size:11.5px;line-height:1.45;font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);overflow-wrap:anywhere;max-width:640px}
.dsh-us-scene{margin-top:16px;display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.dsh-us-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.2;max-width:100%}
.dsh-us-chip.is-warn{color:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 28%,var(--dsw-alias-border-l2))}
.dsh-us-chip.is-brand{color:var(--dsw-alias-brand-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 28%,var(--dsw-alias-border-l2))}
.dsh-us-hero-stats{display:flex;flex-wrap:wrap;gap:18px;margin-top:19px}
.dsh-us-stat{display:flex;align-items:baseline;gap:6px;color:var(--dsw-alias-label-secondary);font-size:11.5px;white-space:nowrap}
.dsh-us-stat .dsh-us-stat-value{font-size:17px;font-weight:650;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.dsh-us-hero-actions{position:relative;z-index:1;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:8px;flex:0 0 auto;min-width:154px}
.dsh-us-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:34px;padding:0 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;font-weight:560;line-height:1;cursor:pointer;white-space:nowrap;transition:background .12s ease,border-color .12s ease,opacity .12s ease}
.dsh-us-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l4)}
.dsh-us-btn:focus-visible,.dsh-us-icon-btn:focus-visible,.dsh-us-status:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-us-btn:disabled{opacity:.5;cursor:default}
.dsh-us-btn.is-primary{background:var(--dsw-alias-button-primary-fill);border-color:transparent;color:var(--dsw-alias-label-on-color)}
.dsh-us-btn.is-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}
.dsh-us-btn.is-quiet{background:transparent;border-color:transparent;color:var(--dsw-alias-label-secondary)}
.dsh-us-btn.is-quiet:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-us-btn.is-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 28%,var(--dsw-alias-border-l2))}
.dsh-us-btn.is-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}
.dsh-us-btn.is-small{height:30px;padding:0 10px;font-size:12px;border-radius:8px}
.dsh-us-spin{animation:dsh-us-spin 1s linear infinite}
@keyframes dsh-us-spin{to{transform:rotate(360deg)}}
.dsh-us-section{margin-top:26px}
.dsh-us-section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:12px}
.dsh-us-section-title{display:flex;align-items:center;gap:9px;margin:0;font-size:15px;font-weight:650;letter-spacing:-.01em}
.dsh-us-count{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:19px;padding:0 6px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums}
.dsh-us-card{border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-card.is-soft{background:var(--dsw-alias-bg-layer-2)}
.dsh-us-current{padding:18px 18px 16px}
.dsh-us-current-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.dsh-us-current-name{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;font-weight:620;overflow-wrap:anywhere}
.dsh-us-current-meta{color:var(--dsw-alias-label-tertiary);font-size:11.5px;margin-top:4px;overflow-wrap:anywhere}
.dsh-us-current-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.dsh-us-empty{padding:34px 24px;text-align:center;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-empty-icon{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:11px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);margin-bottom:12px}
.dsh-us-empty h3{margin:0 0 6px;font-size:14px;font-weight:620}
.dsh-us-empty p{margin:0 auto;max-width:460px;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.6}
.dsh-us-list{display:flex;flex-direction:column;gap:9px}
.dsh-us-snap{display:flex;align-items:flex-start;gap:13px;padding:14px 15px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);transition:background .12s ease,border-color .12s ease}
.dsh-us-snap:hover{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l4)}
.dsh-us-snap-icon{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary);flex:0 0 auto;margin-top:1px}
.dsh-us-snap-main{min-width:0;flex:1 1 auto}
.dsh-us-snap-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13.5px;font-weight:620;line-height:1.35;overflow-wrap:anywhere}
.dsh-us-snap-sub{display:flex;align-items:center;gap:7px;flex-wrap:wrap;color:var(--dsw-alias-label-tertiary);font-size:11.5px;line-height:1.4;margin-top:4px;overflow-wrap:anywhere}
.dsh-us-snap-note{color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.45;margin-top:6px;overflow-wrap:anywhere}
.dsh-us-snap-stats{display:flex;flex-wrap:wrap;gap:13px;margin-top:7px;color:var(--dsw-alias-label-secondary);font-size:11.5px}
.dsh-us-snap-stats b{font-weight:650;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.dsh-us-snap-actions{display:flex;align-items:center;gap:4px;flex:0 0 auto;padding-top:1px}
.dsh-us-tag{display:inline-flex;align-items:center;height:19px;padding:0 6px;border-radius:5px;font-size:10.5px;font-weight:600;line-height:1;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);white-space:nowrap}
.dsh-us-tag.is-brand{color:var(--dsw-alias-brand-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 26%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1))}
.dsh-us-tag.is-warn{color:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 26%,var(--dsw-alias-border-l2))}
.dsh-us-tag.is-success{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 26%,var(--dsw-alias-border-l2))}
.dsh-us-offline{padding:26px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-offline-head{display:flex;align-items:flex-start;gap:15px}
.dsh-us-offline-icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-warn-primary);flex:0 0 auto}
.dsh-us-offline h2{margin:0;font-size:18px;font-weight:650;letter-spacing:-.015em}
.dsh-us-offline p{margin:6px 0 0;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.6;max-width:680px}
.dsh-us-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:20px}
.dsh-us-step{padding:13px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:11px;background:var(--dsw-alias-bg-layer-2)}
.dsh-us-step-num{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-size:10.5px;font-weight:700;margin-bottom:8px}
.dsh-us-step p{margin:0;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.55}
.dsh-us-step code{font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);font-size:10.5px;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dsh-us-offline-grid{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(260px,.85fr);gap:14px;margin-top:20px;align-items:start}
.dsh-us-offline-grid .dsh-us-steps{margin-top:0}
.dsh-us-diag{padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:11px;background:var(--dsw-alias-bg-layer-2);min-width:0}
.dsh-us-diag-title{display:flex;align-items:center;gap:7px;margin:0 0 5px;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:650}
.dsh-us-diag-row{display:flex;flex-direction:column;gap:2px;padding:7px 0;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0}
.dsh-us-diag-row:last-of-type{border-bottom:0}
.dsh-us-diag-row span{color:var(--dsw-alias-label-tertiary);font-size:10.5px}
.dsh-us-diag-row b{color:var(--dsw-alias-label-primary);font-size:11px;font-weight:550;line-height:1.45;overflow-wrap:anywhere}
.dsh-us-diag-row b.is-mono{font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);font-size:10.5px;font-weight:400}
.dsh-us-diag-error{margin-top:8px;padding:8px 9px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,var(--dsw-alias-bg-layer-1));border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 22%,var(--dsw-alias-border-l2));color:var(--dsw-alias-state-error-primary);font-size:10.5px;line-height:1.5;overflow-wrap:anywhere}
.dsh-us-offline-foot{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:18px}
.dsh-us-offline-error{margin-top:12px;padding:9px 11px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,var(--dsw-alias-bg-layer-1));border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 24%,var(--dsw-alias-border-l2));color:var(--dsw-alias-state-error-primary);font-size:11.5px;line-height:1.5;overflow-wrap:anywhere}
.dsh-us-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsh-us-search{position:relative;display:flex;align-items:center;min-width:210px}
.dsh-us-search svg{position:absolute;left:9px;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.dsh-us-search input{height:31px;width:100%;padding:0 10px 0 30px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;outline:none}
.dsh-us-search input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}
.dsh-us-label{display:block;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);margin:0 0 6px}
.dsh-us-input,.dsh-us-textarea{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none}
.dsh-us-input{height:34px;padding:0 10px}
.dsh-us-textarea{min-height:76px;padding:9px 10px;resize:vertical;line-height:1.5}
.dsh-us-input:focus,.dsh-us-textarea:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}
.dsh-us-field{margin-bottom:14px}
.dsh-us-field:last-child{margin-bottom:0}
.dsh-us-check{display:flex;align-items:flex-start;gap:8px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5;cursor:pointer;user-select:none}
.dsh-us-check input{margin:2px 0 0;accent-color:var(--dsw-alias-brand-primary);flex:0 0 auto}
.dsh-us-hint{color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:1.5;margin-top:6px}
.dsh-us-error-text{color:var(--dsw-alias-state-error-primary);font-size:11.5px;line-height:1.5;margin-top:6px}
.dsh-us-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--dsw-alias-bg-mask-1)}
.dsh-us-modal{width:min(560px,100%);max-height:min(86vh,880px);display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-overlay);box-shadow:0 24px 80px var(--dsw-alias-bg-mask-3);overflow:hidden}
.dsh-us-modal.is-wide{width:min(880px,100%)}
.dsh-us-modal:focus{outline:none}
.dsh-us-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:18px 20px 14px;border-bottom:1px solid var(--dsw-alias-border-l2)}
.dsh-us-modal-head h2{margin:0;font-size:16px;font-weight:650;letter-spacing:-.01em;line-height:1.35;overflow-wrap:anywhere}
.dsh-us-modal-head p{margin:5px 0 0;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.5;overflow-wrap:anywhere}
.dsh-us-modal-body{padding:18px 20px;overflow:auto;min-height:0}
.dsh-us-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:14px 20px;border-top:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1)}
.dsh-us-modal-foot .dsh-us-hint{margin:0 auto 0 0;max-width:320px}
.dsh-us-warnbox{display:flex;align-items:flex-start;gap:9px;padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-warn-primary) 24%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,var(--dsw-alias-bg-layer-1));border-radius:9px;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.55;margin-bottom:14px}
.dsh-us-warnbox svg{color:var(--dsw-alias-state-warn-primary);flex:0 0 auto;margin-top:1px}
.dsh-us-detail-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px}
.dsh-us-detail-stat{padding:10px 11px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2)}
.dsh-us-detail-stat b{display:block;font-size:16px;font-weight:650;line-height:1.2;font-variant-numeric:tabular-nums}
.dsh-us-detail-stat span{display:block;color:var(--dsw-alias-label-tertiary);font-size:10.5px;margin-top:3px}
.dsh-us-scripts{margin:0 0 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2);padding:9px 11px}
.dsh-us-scripts summary{cursor:pointer;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600}
.dsh-us-script-row{display:flex;align-items:baseline;gap:8px;padding:6px 0;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:11px;line-height:1.45}
.dsh-us-script-row:last-child{border-bottom:0}
.dsh-us-script-row code{font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);color:var(--dsw-alias-label-tertiary);font-size:10.5px}
.dsh-us-object{border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-1);margin-bottom:7px;overflow:hidden}
.dsh-us-object summary{display:flex;align-items:center;gap:8px;padding:9px 11px;cursor:pointer;list-style:none;color:var(--dsw-alias-label-primary);font-size:12px;font-weight:560;line-height:1.4}
.dsh-us-object summary::-webkit-details-marker{display:none}
.dsh-us-object summary:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-us-object-path{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-us-object-meta{margin-left:auto;display:flex;align-items:center;gap:6px;color:var(--dsw-alias-label-tertiary);font-size:10.5px;font-weight:400;flex:0 0 auto}
.dsh-us-object-body{padding:2px 11px 10px;border-top:1px solid var(--dsw-alias-border-l1)}
.dsh-us-comp{padding:9px 0 7px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-us-comp:last-child{border-bottom:0}
.dsh-us-comp-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:11.5px;font-weight:600}
.dsh-us-comp-head code{font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);font-weight:400;font-size:10px;color:var(--dsw-alias-label-tertiary)}
.dsh-us-props{margin-top:6px;display:flex;flex-direction:column;gap:2px}
.dsh-us-prop{display:grid;grid-template-columns:minmax(120px,0.9fr) minmax(0,1.6fr);gap:10px;padding:2px 0;font-size:11px;line-height:1.45}
.dsh-us-prop-key{color:var(--dsw-alias-label-secondary);font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);font-size:10.5px;overflow-wrap:anywhere}
.dsh-us-prop-val{color:var(--dsw-alias-label-primary);font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);font-size:10.5px;overflow-wrap:anywhere}
.dsh-us-prop-val.is-ref{color:var(--dsw-alias-brand-primary)}
.dsh-us-prop-val.is-muted{color:var(--dsw-alias-label-tertiary)}
.dsh-us-truncated{padding:7px 0 0;color:var(--dsw-alias-label-tertiary);font-size:10.5px}
.dsh-us-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:1100;max-width:min(560px,calc(100vw - 48px));padding:10px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-toast-bg);color:var(--dsw-alias-toast-label);box-shadow:0 12px 36px var(--dsw-alias-bg-mask-2);font-size:12px;line-height:1.5;display:flex;align-items:flex-start;gap:8px}
.dsh-us-toast.is-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 40%,var(--dsw-alias-border-l2));color:var(--dsw-alias-state-error-primary)}
.dsh-us-toast svg{flex:0 0 auto;margin-top:1px}
.dsh-us-loading{display:flex;align-items:center;gap:8px;padding:26px 0;color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-us-mono{font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace)}
.dsh-us-safety{position:relative;display:flex;align-items:stretch;justify-content:space-between;gap:22px;padding:22px 24px;border:1px solid var(--dsw-alias-border-l2);border-left:3px solid var(--dsw-alias-border-l3);border-radius:14px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.dsh-us-safety.is-good{border-left-color:var(--dsw-alias-state-success-primary)}
.dsh-us-safety.is-warn{border-left-color:var(--dsw-alias-state-warn-primary)}
.dsh-us-safety.is-neutral{border-left-color:var(--dsw-alias-label-tertiary)}
.dsh-us-safety-main{min-width:0;flex:1 1 auto}
.dsh-us-safety-top{display:flex;align-items:center;flex-wrap:wrap;gap:8px;color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-us-safety-connection{display:inline-flex;align-items:center;gap:7px;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-us-safety-state{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin-top:15px;font-size:19px;font-weight:650;line-height:1.25;letter-spacing:-.015em}
.dsh-us-safety-state .is-good{color:var(--dsw-alias-state-success-primary)}
.dsh-us-safety-state .is-warn{color:var(--dsw-alias-state-warn-primary)}
.dsh-us-safety-sub{margin-top:6px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5;overflow-wrap:anywhere}
.dsh-us-safety-path{margin-top:9px;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:1.45;font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);overflow-wrap:anywhere;max-width:720px}
.dsh-us-safety-stats{display:flex;flex-wrap:wrap;gap:16px;margin-top:15px;color:var(--dsw-alias-label-secondary);font-size:11.5px}
.dsh-us-safety-stats b{font-size:16px;font-weight:650;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;margin-right:4px}
.dsh-us-safety-actions{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:8px;flex:0 0 auto;min-width:154px}
.dsh-us-safety-actions .dsh-us-btn{width:100%}
.dsh-us-safety-links{display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap}
.dsh-us-timeline{display:flex;flex-direction:column;gap:16px}
.dsh-us-timeline-group{display:flex;flex-direction:column;gap:7px}
.dsh-us-timeline-head{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-tertiary);font-size:11px;font-weight:650;letter-spacing:.06em;text-transform:uppercase}
.dsh-us-timeline-head::after{content:"";height:1px;flex:1 1 auto;background:var(--dsw-alias-border-l1)}
.dsh-us-snap{position:relative;display:flex;align-items:flex-start;gap:11px;padding:13px 14px;border:1px solid var(--dsw-alias-border-l2);border-left:3px solid var(--dsw-alias-border-l3);border-radius:11px;background:var(--dsw-alias-bg-layer-1);transition:background .12s ease,border-color .12s ease}
.dsh-us-snap:hover{background:var(--dsw-alias-bg-layer-2);border-top-color:var(--dsw-alias-border-l4);border-right-color:var(--dsw-alias-border-l4);border-bottom-color:var(--dsw-alias-border-l4)}
.dsh-us-snap.is-good{border-left-color:var(--dsw-alias-state-success-primary)}
.dsh-us-snap.is-warn{border-left-color:var(--dsw-alias-state-warn-primary)}
.dsh-us-snap.is-neutral{border-left-color:var(--dsw-alias-border-l3)}
.dsh-us-snap-mark{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9px;font-size:13px;font-weight:700;flex:0 0 auto;margin-top:1px}
.dsh-us-snap-mark.tone-0{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary)}
.dsh-us-snap-mark.tone-1{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-success-primary)}
.dsh-us-snap-mark.tone-2{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-warn-primary)}
.dsh-us-snap-mark.tone-3{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-business-primary)}
.dsh-us-snap-main{min-width:0;flex:1 1 auto}
.dsh-us-snap-open{display:flex;align-items:center;gap:7px;flex-wrap:wrap;width:100%;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13.5px;font-weight:620;line-height:1.35;text-align:left;cursor:pointer}
.dsh-us-snap-open:hover{color:var(--dsw-alias-brand-primary)}
.dsh-us-snap-open:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:3px;border-radius:4px}
.dsh-us-snap-title-text{overflow-wrap:anywhere}
.dsh-us-snap-sub{display:flex;align-items:center;gap:6px;flex-wrap:wrap;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:1.4;margin-top:4px;overflow-wrap:anywhere}
.dsh-us-snap-note{color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.45;margin-top:5px;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dsh-us-snap-stats{display:flex;flex-wrap:wrap;gap:11px;margin-top:6px;color:var(--dsw-alias-label-secondary);font-size:11px}
.dsh-us-snap-stats b{font-weight:650;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.dsh-us-snap-actions{display:flex;align-items:center;gap:3px;flex:0 0 auto;padding-top:1px}
.dsh-us-snap-actions .dsh-us-btn{height:30px}
.dsh-us-snap-menu{position:relative}
.dsh-us-menu{position:absolute;right:0;top:36px;z-index:30;min-width:190px;padding:5px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-overlay);box-shadow:0 12px 32px var(--dsw-alias-bg-mask-2)}
.dsh-us-menu-item{display:flex;align-items:center;gap:8px;width:100%;padding:8px 9px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;text-align:left;cursor:pointer;white-space:nowrap}
.dsh-us-menu-item:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.dsh-us-menu-item.is-danger{color:var(--dsw-alias-state-error-primary)}
.dsh-us-menu-item.is-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}
.dsh-us-menu-item:disabled{opacity:.45;cursor:default}
.dsh-us-menu-sep{height:1px;margin:4px 3px;background:var(--dsw-alias-border-l1)}
.dsh-us-snap-pin{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.dsh-us-snap-pin:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-us-snap-pin.is-pinned{color:var(--dsw-alias-state-warn-primary)}
.dsh-us-result{display:flex;align-items:flex-start;gap:10px;margin-bottom:16px;padding:12px 13px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 24%,var(--dsw-alias-border-l2));border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5}
.dsh-us-result.is-warn{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 28%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,var(--dsw-alias-bg-layer-1))}
.dsh-us-result-main{min-width:0;flex:1 1 auto}
.dsh-us-result-title{color:var(--dsw-alias-label-primary);font-weight:650}
.dsh-us-result-stats{display:flex;flex-wrap:wrap;gap:11px;margin-top:5px;font-size:11px}
.dsh-us-result-stats b{font-weight:650;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.dsh-us-result details{margin-top:6px}
.dsh-us-result summary{cursor:pointer;color:var(--dsw-alias-label-secondary);font-size:11px}
.dsh-us-offline-steps{display:flex;flex-direction:column;gap:0;margin-top:18px}
.dsh-us-offline-step{display:flex;align-items:flex-start;gap:11px;padding:10px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-us-offline-step:last-child{border-bottom:0}
.dsh-us-offline-step .dsh-us-step-num{margin:0;flex:0 0 auto}
.dsh-us-offline-step p{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.55}
.dsh-us-diag-details{margin-top:18px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2);padding:9px 11px}
.dsh-us-diag-details summary{cursor:pointer;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600}
.dsh-us-container-page .dsh-us-shell{max-width:1400px}
.dsh-us-container-page .dsh-us-header{margin-bottom:18px}
.dsh-us-container-graphpage{padding:calc(var(--dsh-frame-top-clearance,0px) + 14px) 18px 28px}
.dsh-us-container-stage{position:relative;min-height:calc(100vh - 92px)}
.dsh-us-container-graph-layer{width:100%}
.dsh-us-container-stage.is-state{display:flex;align-items:center;justify-content:center}
.dsh-us-container-state-layer{width:100%;min-height:calc(100vh - 120px);display:flex;align-items:center;justify-content:center}
.dsh-us-container-float-layer{position:sticky;top:0;height:0;z-index:10;pointer-events:none}
.dsh-us-container-float-header{position:absolute;top:14px;left:14px;right:14px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;z-index:12;flex-wrap:wrap}
.dsh-us-container-float-heading,.dsh-us-container-top-stats,.dsh-us-container-float-actions{pointer-events:auto;padding:9px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 80%,transparent);border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 82%,transparent);backdrop-filter:blur(12px);box-shadow:0 8px 28px var(--dsw-alias-bg-mask-1)}
.dsh-us-container-float-heading .dsh-us-title{font-size:22px;line-height:1.15}
.dsh-us-container-float-heading .dsh-us-sub{margin-top:3px;font-size:11px}
.dsh-us-container-float-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dsh-us-container-top-stats{flex:1 1 420px;padding:7px 10px;min-width:0}
.dsh-us-container-top-stats .dsh-us-container-stats{padding:0;border:0;background:transparent;gap:0;flex-wrap:wrap}
.dsh-us-container-top-stats .dsh-us-container-stats span{padding:0 9px;font-size:10px}
.dsh-us-container-top-stats .dsh-us-container-stats b{font-size:16px}
.dsh-us-container-float-search{position:absolute;top:92px;left:14px;z-index:11;pointer-events:auto}
.dsh-us-container-float-search .dsh-us-container-toolbar{margin:0;padding:5px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 80%,transparent);border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 84%,transparent);backdrop-filter:blur(12px);box-shadow:0 8px 28px var(--dsw-alias-bg-mask-1)}
.dsh-us-container-float-search .dsh-us-search{width:280px;max-width:calc(100vw - 80px)}
.dsh-us-container-stage .dsh-us-container-inspector.is-overlay{top:150px;right:14px;width:min(300px,calc(100% - 28px));max-height:calc(100% - 230px)}
.dsh-us-container-graphpage .dsh-us-graph-canvas{border-radius:14px}
.dsh-us-container-graphpage .dsh-us-graph-camera{top:82px;right:14px;bottom:auto}
.dsh-us-container-stats{display:flex;align-items:center;flex-wrap:wrap;gap:0;padding:12px 16px;border:1px solid var(--dsw-alias-border-l2);border-radius:11px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:11px}
.dsh-us-container-stats span{display:inline-flex;align-items:baseline;gap:5px;padding:0 18px;border-right:1px solid var(--dsw-alias-border-l1)}
.dsh-us-container-stats span:first-child{padding-left:2px}
.dsh-us-container-stats span:last-child{border-right:0}
.dsh-us-container-stats b{font-size:19px;font-weight:680;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.dsh-us-container-stats .is-warn{color:var(--dsw-alias-state-warn-primary)}
.dsh-us-container-stats .is-warn b{color:var(--dsw-alias-state-warn-primary)}
.dsh-us-container-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:14px 0 16px}
.dsh-us-container-modes{display:inline-flex;align-items:center;gap:2px;padding:3px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-container-mode{display:inline-flex;align-items:center;gap:6px;height:29px;padding:0 10px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;cursor:pointer}
.dsh-us-container-mode:hover{color:var(--dsw-alias-label-primary)}
.dsh-us-container-mode.is-active{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-us-container-filters{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.dsh-us-search.is-compact{min-width:190px;max-width:300px;height:31px}
.dsh-us-search-clear{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:15px;line-height:1;cursor:pointer}
.dsh-us-search-clear:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-us-graph-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:min(560px,calc(100vh - 160px));color:var(--dsw-alias-label-tertiary);text-align:center}
.dsh-us-graph-empty p{margin:0;font-size:12px}
.dsh-us-container-select{height:31px;max-width:210px;padding:0 25px 0 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:11px;cursor:pointer}
.dsh-us-container-grid-layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px;align-items:start}
.dsh-us-container-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;min-width:0}
.dsh-us-container-group{padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:11px;background:var(--dsw-alias-bg-layer-1);min-width:0}
.dsh-us-container-group-head{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;font-size:12px;font-weight:620;color:var(--dsw-alias-label-primary)}
.dsh-us-container-group-head b{font-size:11px;padding:1px 6px;border-radius:999px;background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-secondary);font-weight:600}
.dsh-us-container-group-meta{width:100%;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:400}
.dsh-us-object-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(25px,1fr));gap:5px;margin-top:9px}
.dsh-us-object-tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;height:29px;padding:3px;border:1px solid color-mix(in srgb,var(--dsh-us-node-color) 30%,var(--dsw-alias-border-l2));border-radius:5px;background:color-mix(in srgb,var(--dsh-us-node-color) 7%,var(--dsw-alias-bg-layer-1));color:var(--dsh-us-node-color);cursor:pointer;overflow:hidden}
.dsh-us-object-tile:hover{background:color-mix(in srgb,var(--dsh-us-node-color) 15%,var(--dsw-alias-bg-layer-1))}
.dsh-us-object-tile.is-selected{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 25%,transparent)}
.dsh-us-object-tile-bars{display:flex;align-items:flex-end;gap:2px;height:9px}
.dsh-us-object-tile-bar{display:block;width:2px;height:6px;border-radius:1px;background:currentColor;opacity:.78}
.dsh-us-object-tile-bar:nth-child(2){height:8px;opacity:.62}
.dsh-us-object-tile-bar:nth-child(3){height:5px;opacity:.48}
.dsh-us-object-tile-bar:nth-child(4){height:7px;opacity:.36}
.dsh-us-object-tile-dots{display:flex;align-items:center;gap:2px;height:4px}
.dsh-us-object-tile-dots i{width:3px;height:3px;border-radius:50%;background:var(--dsw-alias-state-business-primary);opacity:.85}
.dsh-us-container-inspector{position:sticky;top:18px;padding:15px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);min-width:0}
.dsh-us-container-inspector.is-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:170px;color:var(--dsw-alias-label-tertiary);text-align:center;font-size:11.5px;line-height:1.5}
.dsh-us-container-inspector.is-empty p{margin:0;max-width:240px}
.dsh-us-container-inspector-head{display:flex;align-items:flex-start;justify-content:space-between;gap:9px}
.dsh-us-container-inspector-eyebrow{color:var(--dsw-alias-label-tertiary);font-size:10px;text-transform:uppercase;letter-spacing:.08em}
.dsh-us-container-inspector h2{margin:4px 0 0;font-size:16px;line-height:1.3;overflow-wrap:anywhere}
.dsh-us-container-path{margin-top:4px;color:var(--dsw-alias-label-tertiary);font-size:10px;font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace);overflow-wrap:anywhere}
.dsh-us-container-chips{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0}
.dsh-us-container-section{margin-top:15px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.dsh-us-container-section h3{margin:0 0 7px;color:var(--dsw-alias-label-secondary);font-size:10.5px;font-weight:650;text-transform:uppercase;letter-spacing:.06em}
.dsh-us-container-empty-row{color:var(--dsw-alias-label-tertiary);font-size:10.5px;line-height:1.45;padding:3px 0}
.dsh-us-container-component{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:5px 0;font-size:11px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-us-container-component:last-child{border-bottom:0}
.dsh-us-container-component code{color:var(--dsw-alias-label-tertiary);font-size:9.5px;font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace)}
.dsh-us-container-ref{display:flex;flex-direction:column;gap:2px;padding:5px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-us-container-ref:last-child{border-bottom:0}
.dsh-us-container-ref-name{color:var(--dsw-alias-label-primary);font-size:10.5px;font-weight:600}
.dsh-us-container-ref-target{color:var(--dsw-alias-label-tertiary);font-size:9.5px;line-height:1.4;overflow-wrap:anywhere;font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace)}
.dsh-us-container-script{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:4px 0;font-size:10.5px}
.dsh-us-container-script code{color:var(--dsw-alias-label-tertiary);font-size:9.5px}
.dsh-us-container-graph-layout{position:relative;display:block}
.dsh-us-container-graph-main{min-width:0}
.dsh-us-container-inspector.is-overlay{position:absolute;top:12px;right:12px;z-index:8;width:min(310px,calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;background:var(--dsw-alias-bg-overlay);box-shadow:0 16px 42px var(--dsw-alias-bg-mask-2)}
.dsh-us-graph-controls{margin-bottom:10px}
.dsh-us-graph-levels{display:flex;align-items:center;gap:2px;flex-wrap:wrap;border-bottom:1px solid var(--dsw-alias-border-l2);margin-bottom:8px}
.dsh-us-graph-level{padding:7px 9px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer}
.dsh-us-graph-level:hover{color:var(--dsw-alias-label-primary)}
.dsh-us-graph-level.is-active{border-bottom-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);font-weight:600}
.dsh-us-graph-level:disabled{opacity:.45;cursor:default}
.dsh-us-graph-toggles{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:8px}
.dsh-us-container-toggle{height:26px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;cursor:pointer}
.dsh-us-container-toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-us-container-toggle.is-on{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary)}
.dsh-us-hop-switch{display:inline-flex;align-items:center;gap:1px;padding:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px}
.dsh-us-hop-switch button{height:22px;padding:0 7px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;cursor:pointer}
.dsh-us-hop-switch button.is-active{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-us-graph-breadcrumb{display:flex;align-items:center;gap:5px;flex-wrap:wrap;color:var(--dsw-alias-label-tertiary);font-size:10.5px;margin-bottom:8px}
.dsh-us-graph-breadcrumb button{padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;cursor:pointer}
.dsh-us-graph-breadcrumb button:hover{color:var(--dsw-alias-brand-primary)}
.dsh-us-graph-breadcrumb .is-current{color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-us-graph-canvas{position:relative;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;min-height:560px;user-select:none;-webkit-user-select:none}
.dsh-us-graph-svg{display:block;width:100%;height:auto;min-height:560px;font-family:inherit;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.dsh-us-graph-svg:active{cursor:grabbing}
.dsh-us-graph-camera{position:absolute;top:10px;right:10px;z-index:5;display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100% - 20px)}
.dsh-us-graph-zoom{display:inline-flex;align-items:center;gap:1px;padding:3px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-overlay);box-shadow:0 4px 14px var(--dsw-alias-bg-mask-1)}
.dsh-us-graph-zoom button{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:15px;line-height:1;cursor:pointer}
.dsh-us-graph-zoom button:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-us-graph-zoom span{min-width:37px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:10px;font-variant-numeric:tabular-nums}
.dsh-us-graph-camera-btn{height:30px;padding:0 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;cursor:pointer;box-shadow:0 4px 14px var(--dsw-alias-bg-mask-1)}
.dsh-us-graph-camera-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-us-graph-pan-hint{position:absolute;left:10px;bottom:9px;z-index:5;padding:4px 7px;border-radius:5px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 82%,transparent);color:var(--dsw-alias-label-tertiary);font-size:10px;pointer-events:none}
.dsh-us-graph-node:focus{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:3px;border-radius:4px}
.dsh-us-graph-label{font-size:11px;fill:var(--dsw-alias-label-secondary);pointer-events:none}
.dsh-us-graph-count{font-size:13px;font-weight:700;fill:var(--dsw-alias-label-primary);pointer-events:none}
.dsh-us-graph-sub{font-size:9px;fill:var(--dsw-alias-label-tertiary);pointer-events:none}
.dsh-us-container-offline{display:flex;flex-direction:column;align-items:center;text-align:center;gap:9px;margin-top:26px;padding:34px 18px;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-container-offline-icon{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-secondary)}
.dsh-us-container-offline h2{margin:0;font-size:18px}
.dsh-us-container-offline p{margin:0;max-width:420px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.55}
.dsh-us-container-actions{display:flex;gap:8px;margin-top:5px}
.dsh-us-container-loading{display:flex;align-items:center;justify-content:center;gap:8px;min-height:220px;color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-us-drawer-overlay{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;background:var(--dsw-alias-bg-mask-1)}
.dsh-us-drawer{width:min(600px,100vw);height:100%;display:flex;flex-direction:column;border-left:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-overlay);box-shadow:-20px 0 60px var(--dsw-alias-bg-mask-2);outline:none}
.dsh-us-drawer-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:18px 20px 14px;border-bottom:1px solid var(--dsw-alias-border-l2);flex:0 0 auto}
.dsh-us-drawer-head h2{margin:0;font-size:16px;font-weight:650;line-height:1.35;overflow-wrap:anywhere}
.dsh-us-drawer-head p{margin:5px 0 0;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.5;overflow-wrap:anywhere}
.dsh-us-drawer-body{min-height:0;overflow:auto;padding:16px 20px;flex:1 1 auto}
.dsh-us-drawer-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 20px;border-top:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);flex:0 0 auto}
.dsh-us-tabs{display:flex;align-items:center;gap:2px;border-bottom:1px solid var(--dsw-alias-border-l2);margin-bottom:15px;overflow:auto}
.dsh-us-tab{padding:8px 10px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
.dsh-us-tab:hover{color:var(--dsw-alias-label-primary)}
.dsh-us-tab.is-active{border-bottom-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);font-weight:600}
.dsh-us-ref-row{display:flex;flex-direction:column;gap:3px;padding:9px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;margin-bottom:6px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-ref-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:11.5px;font-weight:600}
.dsh-us-ref-target{color:var(--dsw-alias-brand-primary);font-size:11px;line-height:1.45;overflow-wrap:anywhere;font-family:var(--ds-font-family-code,ui-monospace,Consolas,monospace)}
.dsh-us-ref-target.is-missing{color:var(--dsw-alias-label-tertiary)}
.dsh-us-ref-object{color:var(--dsw-alias-label-tertiary);font-size:10.5px;overflow-wrap:anywhere}
.dsh-us-script-table{display:flex;flex-direction:column;gap:6px}
.dsh-us-script-card{padding:9px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1)}
.dsh-us-script-card b{display:block;font-size:11.5px;font-weight:600;overflow-wrap:anywhere}
.dsh-us-script-card code{display:block;margin-top:3px;color:var(--dsw-alias-label-tertiary);font-size:10.5px;overflow-wrap:anywhere}
.dsh-us-script-card span{display:block;margin-top:2px;color:var(--dsw-alias-label-tertiary);font-size:10.5px;overflow-wrap:anywhere}
@media (max-width:1100px){
  .dsh-us-container-top-stats{flex-basis:100%;order:3}
  .dsh-us-container-float-search{top:150px}
  .dsh-us-container-stage .dsh-us-container-inspector.is-overlay{top:210px}
}
@media (max-width:700px){
  .dsh-us-container-float-header{gap:6px}
  .dsh-us-container-float-heading,.dsh-us-container-top-stats,.dsh-us-container-float-actions{padding:7px 9px}
  .dsh-us-container-top-stats .dsh-us-container-stats span{padding:0 7px}
  .dsh-us-container-float-search{top:220px}
  .dsh-us-container-stage .dsh-us-container-inspector.is-overlay{top:280px;max-height:calc(100% - 340px)}
  .dsh-us-container-graphpage .dsh-us-graph-canvas{min-height:420px}
  .dsh-us-container-graphpage .dsh-us-graph-svg{min-height:420px}
}
@media (max-width:820px){
  .dsh-us-page{padding:calc(var(--dsh-frame-top-clearance,0px) + 18px) 18px 56px}
  .dsh-us-hero{flex-direction:column;gap:18px;padding:20px}
  .dsh-us-hero-actions{flex-direction:row;align-items:center;justify-content:flex-start;min-width:0;flex-wrap:wrap}
  .dsh-us-safety{flex-direction:column;gap:16px;padding:18px}
  .dsh-us-safety-actions{flex-direction:row;align-items:center;justify-content:flex-start;min-width:0;flex-wrap:wrap}
  .dsh-us-safety-actions .dsh-us-btn{width:auto}
  .dsh-us-offline-grid{grid-template-columns:1fr}
  .dsh-us-steps{grid-template-columns:1fr}
  .dsh-us-snap{flex-wrap:wrap}
  .dsh-us-snap-actions{width:100%;justify-content:flex-end;border-top:1px solid var(--dsw-alias-border-l1);padding-top:8px;margin-top:1px}
  .dsh-us-detail-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dsh-us-drawer{width:100vw}
  .dsh-us-container-grid-layout,.dsh-us-container-graph-layout{grid-template-columns:1fr}
  .dsh-us-container-inspector{position:static}
  .dsh-us-container-groups{grid-template-columns:1fr}
  .dsh-us-graph-canvas,.dsh-us-graph-svg{min-height:360px}
}
@media (max-width:560px){
  .dsh-us-header{flex-direction:column;gap:12px}
  .dsh-us-header-tools{width:100%;justify-content:flex-end}
  .dsh-us-title{font-size:22px}
  .dsh-us-hero h2{font-size:19px}
  .dsh-us-safety-state{font-size:17px;margin-top:12px}
  .dsh-us-safety-stats{gap:11px}
  .dsh-us-safety-actions{flex-direction:column;align-items:stretch}
  .dsh-us-safety-actions .dsh-us-btn{width:100%}
  .dsh-us-current-top{flex-direction:column}
  .dsh-us-current-actions{justify-content:flex-start}
  .dsh-us-modal-foot{flex-wrap:wrap}
  .dsh-us-modal-foot .dsh-us-hint{flex-basis:100%;margin:0 0 4px}
  .dsh-us-snap-actions .dsh-us-btn{flex:1 1 auto}
  .dsh-us-timeline-head{margin-top:2px}
  .dsh-us-container-stats{padding:10px 12px;gap:2px}
  .dsh-us-container-stats span{padding:0 9px;font-size:10px}
  .dsh-us-container-stats b{font-size:15px}
  .dsh-us-container-toolbar{align-items:stretch;flex-direction:column}
  .dsh-us-container-modes{width:100%}
  .dsh-us-container-mode{flex:1 1 0;justify-content:center}
  .dsh-us-container-filters{display:grid;grid-template-columns:1fr;width:100%}
  .dsh-us-search.is-compact,.dsh-us-container-select{max-width:none;width:100%}
  .dsh-us-container-inspector{padding:13px}
}
`

    /**
     * Build a translated string and replace named placeholders.
     * @param {string} template - translated template.
     * @param {Record<string, unknown>} values - replacement values.
     * @returns {string} formatted string.
     */
    function fmt(template, values) {
      return String(template).replace(/\{(\w+)\}/g, (match, key) => values[key] === undefined ? match : String(values[key]))
    }

    /**
     * Extract a readable message from a thrown value.
     * @param {unknown} error - thrown value.
     * @returns {string} message text.
     */
    function messageOf(error) {
      if (error instanceof Error && error.message) return error.message
      return String(error)
    }

    /**
     * Format an ISO date for compact display.
     * @param {string} iso - ISO timestamp.
     * @returns {string} local date text.
     */
    function formatDate(iso) {
      if (!iso) return '—'
      const date = new Date(iso)
      if (Number.isNaN(date.getTime())) return String(iso)
      return date.toLocaleString(undefined, {
        month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
      })
    }

    /**
     * Format a byte count.
     * @param {number} bytes - byte size.
     * @returns {string} human-readable size.
     */
    function formatBytes(bytes) {
      const value = Number(bytes) || 0
      if (value < 1024) return `${value} B`
      if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`
      return `${(value / (1024 * 1024)).toFixed(1)} MB`
    }

    /**
     * Format an ISO date with seconds for a tooltip.
     * @param {string} iso - ISO timestamp.
     * @returns {string} full local date text.
     */
    function formatFullDate(iso) {
      if (!iso) return '—'
      const date = new Date(iso)
      if (Number.isNaN(date.getTime())) return String(iso)
      return date.toLocaleString()
    }

    /**
     * Format an ISO timestamp relative to now.
     * @param {string} iso - ISO timestamp.
     * @param {(key: string) => string} t - translator.
     * @returns {string} relative time.
     */
    function relativeTime(iso, t) {
      if (!iso) return '—'
      const date = new Date(iso)
      if (Number.isNaN(date.getTime())) return String(iso)
      const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000))
      if (minutes < 1) return t('justNow')
      if (minutes < 60) return `${minutes} ${t('minutesAgo')}`
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return `${hours} ${t('hoursAgo')}`
      return `${Math.floor(hours / 24)} ${t('daysAgo')}`
    }

    /**
     * Classify an ISO timestamp into a local calendar bucket.
     * @param {string} iso - ISO timestamp.
     * @returns {'today'|'yesterday'|'earlier'} bucket key.
     */
    function dayBucket(iso) {
      const date = new Date(iso)
      if (Number.isNaN(date.getTime())) return 'earlier'
      const startOfToday = new Date()
      startOfToday.setHours(0, 0, 0, 0)
      const startOfYesterday = new Date(startOfToday)
      startOfYesterday.setDate(startOfYesterday.getDate() - 1)
      if (date >= startOfToday) return 'today'
      if (date >= startOfYesterday) return 'yesterday'
      return 'earlier'
    }

    /**
     * Build a deterministic scene mark and tone class.
     * @param {string} name - scene name.
     * @returns {{letter: string, tone: string}} mark data.
     */
    function sceneMark(name) {
      const text = String(name || '?').trim() || '?'
      let hash = 0
      for (let index = 0; index < text.length; index++) hash = (hash * 31 + text.charCodeAt(index)) >>> 0
      return { letter: text.charAt(0).toUpperCase(), tone: `tone-${hash % 4}` }
    }

    /**
     * Count unresolved items in an apply report.
     * @param {any} report - apply report.
     * @returns {number} total issue count.
     */
    function reportIssueCount(report) {
      if (!report) return 0
      return (report.missingObjects ?? 0)
        + (report.missingComponents ?? 0)
        + (report.missingProperties ?? 0)
        + (report.unresolvedReferences ?? 0)
    }

    /**
     * Read pinned snapshot ids from localStorage.
     * @returns {string[]} pinned ids.
     */
    function loadPins() {
      try {
        const value = JSON.parse(localStorage.getItem('dsh.unity-snapshot.pins.v1') || '[]')
        return Array.isArray(value) ? value.filter(item => typeof item === 'string') : []
      } catch {
        return []
      }
    }

    /**
     * Persist pinned snapshot ids.
     * @param {string[]} pins - pinned ids.
     * @returns {void}
     */
    function savePins(pins) {
      try {
        localStorage.setItem('dsh.unity-snapshot.pins.v1', JSON.stringify(pins))
      } catch {
        /* storage may be unavailable */
      }
    }

    /**
     * Build a filesystem-friendly download name.
     * @param {string} name - display name.
     * @returns {string} safe filename stem.
     */
    function slugOf(name) {
      return String(name || 'snapshot').replace(/[\\/:*?"<>|\s]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'snapshot'
    }

    /**
     * Human-readable connection target for errors and hints.
     * @param {string} base - proxy path or absolute bridge URL.
     * @returns {string} display label.
     */
    function bridgeLabel(base) {
      const value = String(base || '')
      return /^https?:/i.test(value) ? value : `DSH 本机代理（→ ${DIRECT_BRIDGE}）`
    }

    /**
     * Call one bridge endpoint.
     * @param {string} base - bridge base URL or same-origin proxy path.
     * @param {string} path - endpoint path.
     * @param {{method?: string, body?: unknown, timeout?: number}} [options] - request options.
     * @returns {Promise<any>} decoded response.
     */
    async function api(base, path, options = {}) {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), options.timeout ?? 8000)
      try {
        const response = await fetch(`${String(base).replace(/\/+$/, '')}${path}`, {
          method: options.method ?? 'GET',
          headers: options.body === undefined ? undefined : { 'Content-Type': 'application/json' },
          body: options.body === undefined ? undefined : JSON.stringify(options.body),
          signal: controller.signal,
        })
        const text = await response.text()
        let data
        try {
          data = text.length === 0 ? {} : JSON.parse(text)
        } catch {
          throw new Error(`Unity 桥接返回了无法解析的内容（HTTP ${response.status}）。`)
        }
        if (!response.ok || data.ok === false) throw new Error(data.error || `HTTP ${response.status}`)
        return data
      } catch (error) {
        if (controller.signal.aborted) {
          throw new Error(`连接 Unity 桥接超时：${bridgeLabel(base)}。请确认 Unity 编辑器已打开，并在 Tools > DSH 快照 中启动桥接。`)
        }
        if (error instanceof TypeError || /Failed to fetch|NetworkError|Load failed/i.test(String(error?.message))) {
          throw new Error(`无法连接 Unity 桥接：${bridgeLabel(base)}。请确认 Unity 编辑器已打开、桥接已启动，并在设置中检查连接方式。`)
        }
        throw error
      } finally {
        clearTimeout(timer)
      }
    }

    /**
     * Render a compact inline icon.
     * @param {{name: string, size?: number}} props - icon name and pixel size.
     * @returns {any} SVG element.
     */
    function Icon({ name, size = 16 }) {
      const common = {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        style: { display: 'block', flex: '0 0 auto' },
      }
      let children
      switch (name) {
        case 'cube':
          children = [
            h('path', { key: 'a', d: 'M12 3 21 8v8l-9 5-9-5V8l9-5Z' }),
            h('path', { key: 'b', d: 'm3.4 8.2 8.6 4.9 8.6-4.9M12 13.1V21' }),
          ]
          break
        case 'save':
          children = [
            h('path', { key: 'a', d: 'M5 3h11l3 3v15H5V3Z' }),
            h('path', { key: 'b', d: 'M8 3v6h8V3M8 21v-7h8v7' }),
          ]
          break
        case 'archive':
          children = [
            h('path', { key: 'a', d: 'M4 7h16v13H4V7Z' }),
            h('path', { key: 'b', d: 'M3 4h18v3H3V4ZM9 11h6' }),
          ]
          break
        case 'play':
          children = [h('path', { key: 'a', d: 'm9 6 9 6-9 6V6Z' })]
          break
        case 'refresh':
          children = [
            h('path', { key: 'a', d: 'M20 7v5h-5' }),
            h('path', { key: 'b', d: 'M19.2 12a7.5 7.5 0 1 1-2.1-5.2L20 9.5' }),
          ]
          break
        case 'update':
          children = [
            h('path', { key: 'a', d: 'M4 12a8 8 0 0 1 13.7-5.7L20 8.5' }),
            h('path', { key: 'b', d: 'M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5' }),
            h('path', { key: 'c', d: 'M4 20v-4.5h4.5' }),
          ]
          break
        case 'trash':
          children = [
            h('path', { key: 'a', d: 'M5 7h14M9 7V4h6v3M6.5 7l1 14h9l1-14M10 11v6M14 11v6' }),
          ]
          break
        case 'download':
          children = [
            h('path', { key: 'a', d: 'M12 4v11M8 11l4 4 4-4M5 20h14' }),
          ]
          break
        case 'eye':
          children = [
            h('path', { key: 'a', d: 'M2.8 12S6.2 5.8 12 5.8 21.2 12 21.2 12 17.8 18.2 12 18.2 2.8 12 2.8 12Z' }),
            h('circle', { key: 'b', cx: 12, cy: 12, r: 2.7 }),
          ]
          break
        case 'close':
          children = [h('path', { key: 'a', d: 'm6 6 12 12M18 6 6 18' })]
          break
        case 'check':
          children = [h('path', { key: 'a', d: 'm4.5 12.5 4.5 4.5L19.5 6.5' })]
          break
        case 'warning':
          children = [
            h('path', { key: 'a', d: 'M12 3 22 21H2L12 3Z' }),
            h('path', { key: 'b', d: 'M12 9v5M12 17.5v.1' }),
          ]
          break
        case 'search':
          children = [
            h('circle', { key: 'a', cx: 10.5, cy: 10.5, r: 6.5 }),
            h('path', { key: 'b', d: 'm15.5 15.5 5 5' }),
          ]
          break
        case 'settings':
          children = [
            h('circle', { key: 'a', cx: 12, cy: 12, r: 3.2 }),
            h('path', { key: 'b', d: 'M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 1.7-.06-.06A1.7 1.7 0 0 0 16.16 18l-.55.23a1.7 1.7 0 0 0-1.02 1.56V20h-2.4v-.09a1.7 1.7 0 0 0-1.1-1.58l-.56-.23a1.7 1.7 0 0 0-1.88.34l-.06.06-1.7-1.7.06-.06A1.7 1.7 0 0 0 7.3 15l-.23-.55a1.7 1.7 0 0 0-1.56-1.02H5.4v-2.4h.09A1.7 1.7 0 0 0 7.07 9.9l.23-.56a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.7-1.7.06.06a1.7 1.7 0 0 0 1.88.34l.56-.23a1.7 1.7 0 0 0 1.02-1.56V4.2h2.4v.09a1.7 1.7 0 0 0 1.02 1.56l.55.23a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.7 1.7-.06.06a1.7 1.7 0 0 0-.34 1.88l.23.55a1.7 1.7 0 0 0 1.56 1.02h.09v2.4h-.09A1.7 1.7 0 0 0 19.4 15Z' }),
          ]
          break
        case 'folder':
          children = [h('path', { key: 'a', d: 'M3 6h7l2 2h9v11H3V6Z' })]
          break
        case 'link':
          children = [
            h('path', { key: 'a', d: 'M10 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.2 1.2' }),
            h('path', { key: 'b', d: 'M14 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1.2-1.2' }),
          ]
          break
        case 'chevron':
          children = [h('path', { key: 'a', d: 'm9 5 7 7-7 7' })]
          break
        case 'copy':
          children = [
            h('rect', { key: 'a', x: 8, y: 8, width: 12, height: 12, rx: 2 }),
            h('path', { key: 'b', d: 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2' }),
          ]
          break
        case 'shield':
          children = [
            h('path', { key: 'a', d: 'M12 3 20 6v6c0 4.4-3.4 7.6-8 9-4.6-1.4-8-4.6-8-9V6l8-3Z' }),
            h('path', { key: 'b', d: 'm8.5 12 2.4 2.4 4.6-5' }),
          ]
          break
        case 'star':
          children = [h('path', { key: 'a', d: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z' })]
          break
        case 'star-filled':
          children = [h('path', { key: 'a', d: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z', fill: 'currentColor', stroke: 'none' })]
          break
        case 'network':
          children = [
            h('circle', { key: 'a', cx: 6, cy: 7, r: 2.2 }),
            h('circle', { key: 'b', cx: 18, cy: 7, r: 2.2 }),
            h('circle', { key: 'c', cx: 12, cy: 18, r: 2.2 }),
            h('path', { key: 'd', d: 'M8 7h8M7 9l4 7M17 9l-4 7' }),
          ]
          break
        case 'grid':
          children = [
            h('rect', { key: 'a', x: 4, y: 4, width: 7, height: 7, rx: 1.5 }),
            h('rect', { key: 'b', x: 13, y: 4, width: 7, height: 7, rx: 1.5 }),
            h('rect', { key: 'c', x: 4, y: 13, width: 7, height: 7, rx: 1.5 }),
            h('rect', { key: 'd', x: 13, y: 13, width: 7, height: 7, rx: 1.5 }),
          ]
          break
        case 'back':
          children = [h('path', { key: 'a', d: 'm15 18-6-6 6-6' })]
          break
        case 'more':
          children = [
            h('circle', { key: 'a', cx: 5, cy: 12, r: 1.4, fill: 'currentColor', stroke: 'none' }),
            h('circle', { key: 'b', cx: 12, cy: 12, r: 1.4, fill: 'currentColor', stroke: 'none' }),
            h('circle', { key: 'c', cx: 19, cy: 12, r: 1.4, fill: 'currentColor', stroke: 'none' }),
          ]
          break
        default:
          children = [h('circle', { key: 'a', cx: 12, cy: 12, r: 8 })]
      }
      return h('svg', common, children)
    }

    /**
     * Render a standard button.
     * @param {any} props - button props.
     * @returns {any} button element.
     */
    function Button({ children, variant = 'default', size, icon, loading, disabled, onClick, title, type = 'button' }) {
      const className = `dsh-us-btn${variant === 'primary' ? ' is-primary' : variant === 'quiet' ? ' is-quiet' : variant === 'danger' ? ' is-danger' : ''}${size === 'small' ? ' is-small' : ''}`
      return h('button', {
        type, className, disabled: disabled || loading === true, onClick, title,
      },
      loading ? h('span', { className: 'dsh-us-spin' }, h(Icon, { name: 'refresh', size: 14 })) : icon ? h(Icon, { name: icon, size: 14 }) : null,
      h('span', null, children))
    }

    /**
     * Render an icon-only button with an accessible label.
     * @param {any} props - icon button props.
     * @returns {any} button element.
     */
    function IconButton({ icon, label, onClick, disabled, danger }) {
      return h('button', {
        type: 'button',
        className: `dsh-us-icon-btn${danger ? ' is-danger' : ''}`,
        title: label,
        'aria-label': label,
        onClick,
        disabled,
      }, h(Icon, { name: icon, size: 16 }))
    }

    /**
     * Render a modal shell with Escape handling.
     * @param {any} props - modal props.
     * @returns {any} modal element.
     */
    function Modal({ title, subtitle, onClose, children, footer, wide, closeLabel = 'Close', dismissible = true }) {
      const dialogRef = useRef(null)
      const closeRef = useRef(null)
      const onCloseRef = useRef(onClose)
      const dismissibleRef = useRef(dismissible)
      onCloseRef.current = onClose
      dismissibleRef.current = dismissible

      useEffect(() => {
        const previous = document.activeElement
        const onKey = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            if (dismissibleRef.current) onCloseRef.current()
            return
          }

          if (event.key !== 'Tab') return
          const dialog = dialogRef.current
          if (!dialog) return
          const nodes = Array.from(dialog.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ))
          if (nodes.length === 0) {
            event.preventDefault()
            dialog.focus()
            return
          }
          const first = nodes[0]
          const last = nodes[nodes.length - 1]
          if (!dialog.contains(document.activeElement)) {
            event.preventDefault()
            first.focus()
            return
          }
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }

        document.addEventListener('keydown', onKey, true)
        const timer = setTimeout(() => {
          const dialog = dialogRef.current
          if (!dialog) return
          const target = dialog.querySelector('input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button[data-autofocus="true"]')
          if (target && typeof target.focus === 'function') target.focus()
          else if (closeRef.current && !closeRef.current.disabled) closeRef.current.focus()
          else dialog.focus()
        }, 30)

        return () => {
          document.removeEventListener('keydown', onKey, true)
          clearTimeout(timer)
          if (previous && previous !== document.body && typeof previous.focus === 'function') previous.focus()
        }
      }, [])

      return h('div', {
        className: 'dsh-us-overlay',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget && dismissibleRef.current) onCloseRef.current()
        },
      }, h('div', {
        ref: dialogRef,
        className: `dsh-us-modal${wide ? ' is-wide' : ''}`,
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        tabIndex: -1,
      },
      h('div', { className: 'dsh-us-modal-head' },
        h('div', null,
          h('h2', null, title),
          subtitle ? h('p', null, subtitle) : null),
        h('button', {
          ref: closeRef,
          type: 'button',
          className: 'dsh-us-icon-btn',
          'aria-label': closeLabel,
          title: closeLabel,
          disabled: !dismissible,
          onClick: () => { if (dismissibleRef.current) onCloseRef.current() },
        }, h(Icon, { name: 'close', size: 16 }))),
      h('div', { className: 'dsh-us-modal-body' }, children),
      footer ? h('div', { className: 'dsh-us-modal-foot' }, footer) : null))
    }

    /**
     * Render a right-side detail drawer with Escape and focus handling.
     * @param {any} props - drawer props.
     * @returns {any} drawer element.
     */
    function Drawer({ title, subtitle, onClose, children, footer, closeLabel = 'Close' }) {
      const panelRef = useRef(null)
      const closeRef = useRef(null)
      const onCloseRef = useRef(onClose)
      onCloseRef.current = onClose

      useEffect(() => {
        const previous = document.activeElement
        const onKey = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onCloseRef.current()
            return
          }
          if (event.key !== 'Tab') return
          const panel = panelRef.current
          if (!panel) return
          const nodes = Array.from(panel.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ))
          if (nodes.length === 0) {
            event.preventDefault()
            panel.focus()
            return
          }
          const first = nodes[0]
          const last = nodes[nodes.length - 1]
          if (!panel.contains(document.activeElement)) {
            event.preventDefault()
            first.focus()
            return
          }
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKey, true)
        const timer = setTimeout(() => {
          const panel = panelRef.current
          if (!panel) return
          const target = panel.querySelector('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])')
          if (target && typeof target.focus === 'function') target.focus()
          else if (closeRef.current && !closeRef.current.disabled) closeRef.current.focus()
          else panel.focus()
        }, 30)
        return () => {
          document.removeEventListener('keydown', onKey, true)
          clearTimeout(timer)
          if (previous && previous !== document.body && typeof previous.focus === 'function') previous.focus()
        }
      }, [])

      return h('div', {
        className: 'dsh-us-drawer-overlay',
        onMouseDown: (event) => { if (event.target === event.currentTarget) onCloseRef.current() },
      }, h('aside', {
        ref: panelRef,
        className: 'dsh-us-drawer',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        tabIndex: -1,
      },
      h('div', { className: 'dsh-us-drawer-head' },
        h('div', null,
          h('h2', null, title),
          subtitle ? h('p', null, subtitle) : null),
        h('button', {
          ref: closeRef,
          type: 'button',
          className: 'dsh-us-icon-btn',
          'aria-label': closeLabel,
          title: closeLabel,
          onClick: () => onCloseRef.current(),
        }, h(Icon, { name: 'close', size: 16 }))),
      h('div', { className: 'dsh-us-drawer-body' }, children),
      footer ? h('div', { className: 'dsh-us-drawer-foot' }, footer) : null))
    }

    /**
     * Render one tag.
     * @param {any} props - tag props.
     * @returns {any} tag element.
     */
    function Tag({ children, tone }) {
      return h('span', { className: `dsh-us-tag${tone ? ` is-${tone}` : ''}` }, children)
    }

    /**
     * Render one statistic.
     * @param {any} props - statistic props.
     * @returns {any} statistic element.
     */
    function Stat({ value, label }) {
      return h('div', { className: 'dsh-us-stat' },
        h('span', { className: 'dsh-us-stat-value' }, value),
        h('span', null, label))
    }

    /**
     * Render a small empty state.
     * @param {any} props - empty state props.
     * @returns {any} element.
     */
    function EmptyState({ icon, title, body, action }) {
      return h('div', { className: 'dsh-us-empty' },
        h('div', { className: 'dsh-us-empty-icon' }, h(Icon, { name: icon || 'archive', size: 19 })),
        h('h3', null, title),
        h('p', null, body),
        action ? h('div', { style: { marginTop: '14px' } }, action) : null)
    }

    /**
     * Render one archive row.
     * @param {any} props - row props.
     * @returns {any} row element.
     */
    function SnapshotRow({
      snapshot, t, busy, pinned, applyInfo,
      onApply, onInspect, onUpdate, onExport, onDelete, onTogglePin,
    }) {
      const [menuOpen, setMenuOpen] = useState(false)
      const menuRef = useRef(null)
      const triggerRef = useRef(null)
      const updatedAt = snapshot.updatedAt || snapshot.createdAt
      const mark = sceneMark(snapshot.sceneName || snapshot.scenePath || snapshot.name)
      const issues = reportIssueCount(applyInfo?.report)
      const totalRefs = snapshot.referenceCount ?? 0
      const unresolvedRefs = applyInfo?.report?.unresolvedReferences ?? 0
      const resolvedRefs = Math.max(0, totalRefs - unresolvedRefs)
      const stateClass = !applyInfo ? 'is-neutral' : issues > 0 ? 'is-warn' : 'is-good'

      useEffect(() => {
        const onOtherMenu = (event) => {
          if (event.detail?.id !== snapshot.id) setMenuOpen(false)
        }
        document.addEventListener('dsh-us-menu-open', onOtherMenu)
        return () => document.removeEventListener('dsh-us-menu-open', onOtherMenu)
      }, [snapshot.id])

      useEffect(() => {
        if (menuOpen && typeof document.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
          document.dispatchEvent(new CustomEvent('dsh-us-menu-open', { detail: { id: snapshot.id } }))
        }
      }, [menuOpen, snapshot.id])

      useEffect(() => {
        if (!menuOpen) return undefined
        const onPointer = (event) => {
          if (menuRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return
          setMenuOpen(false)
        }
        const onKey = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          setMenuOpen(false)
          if (triggerRef.current) triggerRef.current.focus()
        }
        document.addEventListener('mousedown', onPointer)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('mousedown', onPointer)
          document.removeEventListener('keydown', onKey)
        }
      }, [menuOpen])

      const menuItem = (icon, label, action, danger) => h('button', {
        type: 'button',
        role: 'menuitem',
        className: `dsh-us-menu-item${danger ? ' is-danger' : ''}`,
        disabled: busy,
        onClick: () => {
          setMenuOpen(false)
          if (triggerRef.current) triggerRef.current.focus()
          action()
        },
      }, h(Icon, { name: icon, size: 14 }), h('span', null, label))

      return h('div', { className: `dsh-us-snap ${stateClass}` },
        h('div', { className: `dsh-us-snap-mark ${mark.tone}` }, mark.letter),
        h('div', { className: 'dsh-us-snap-main' },
          h('button', {
            type: 'button',
            className: 'dsh-us-snap-open',
            onClick: () => onInspect(snapshot),
            title: t('viewDetails'),
          },
          h('span', { className: 'dsh-us-snap-title-text' }, snapshot.name || snapshot.id),
          pinned ? h(Tag, { tone: 'brand' }, t('pinned')) : null,
          snapshot.selectionOnly ? h(Tag, null, t('selectionOnly')) : null,
          snapshot.prefabStage ? h(Tag, { tone: 'warn' }, t('prefabStage')) : null),
          h('div', { className: 'dsh-us-snap-sub' },
            h(Icon, { name: 'cube', size: 12 }),
            h('span', null, snapshot.sceneName || snapshot.scenePath || t('unknown')),
            h('span', null, '·'),
            h('span', { title: formatFullDate(updatedAt) }, relativeTime(updatedAt, t)),
            h('span', null, '·'),
            h('span', null, formatBytes(snapshot.sizeBytes))),
          snapshot.note ? h('div', { className: 'dsh-us-snap-note' }, snapshot.note) : null,
          h('div', { className: 'dsh-us-snap-stats' },
            h('span', null, h('b', null, snapshot.objectCount ?? 0), ' ', t('objects')),
            h('span', null, h('b', null, snapshot.componentCount ?? 0), ' ', t('components')),
            h('span', null, h('b', null, snapshot.referenceCount ?? 0), ' ', t('references')),
            h('span', null, h('b', null, snapshot.scriptCount ?? 0), ' ', t('scripts')),
            applyInfo
              ? h('span', { className: `dsh-us-chip${issues > 0 ? ' is-warn' : ''}` },
                issues > 0
                  ? `${t('missing')} ${issues}`
                  : totalRefs > 0 ? `${t('references')} ${resolvedRefs}/${totalRefs}` : t('sessionApplied'))
              : null)),
        h('div', { className: 'dsh-us-snap-actions' },
          h(Button, { variant: 'primary', size: 'small', icon: 'play', onClick: () => onApply(snapshot), disabled: busy }, t('restore')),
          h('button', {
            type: 'button',
            className: `dsh-us-snap-pin${pinned ? ' is-pinned' : ''}`,
            title: pinned ? t('unpin') : t('pin'),
            'aria-label': pinned ? t('unpin') : t('pin'),
            'aria-pressed': pinned,
            disabled: busy,
            onClick: () => onTogglePin(snapshot.id),
          }, h(Icon, { name: pinned ? 'star-filled' : 'star', size: 15 })),
          h('div', { className: 'dsh-us-snap-menu', ref: menuRef },
            h('button', {
              ref: triggerRef,
              type: 'button',
              className: 'dsh-us-icon-btn',
              title: t('moreActions'),
              'aria-label': t('moreActions'),
              'aria-haspopup': 'menu',
              'aria-expanded': menuOpen,
              disabled: busy,
              onClick: () => setMenuOpen(value => !value),
            }, h(Icon, { name: 'more', size: 16 })),
            menuOpen
              ? h('div', { className: 'dsh-us-menu', role: 'menu' },
                menuItem('eye', t('viewDetails'), () => onInspect(snapshot)),
                menuItem('update', t('updateHint'), () => onUpdate(snapshot)),
                menuItem('download', t('exportHint'), () => onExport(snapshot)),
                h('div', { className: 'dsh-us-menu-sep', key: 'sep' }),
                menuItem('trash', t('deleteHint'), () => onDelete(snapshot), true))
              : null)))
    }

    /**
     * Render the page.
     * @param {any} props - slot props plus the bound translate function.
     * @returns {any} page element.
     */
    function UnitySnapshotPage(props) {
      const t = props.t
      const [bridge, setBridge] = useState(() => {
        try { return localStorage.getItem(BRIDGE_KEY) || DEFAULT_BRIDGE } catch { return DEFAULT_BRIDGE }
      })
      const [status, setStatus] = useState(null)
      const [checking, setChecking] = useState(true)
      const [snapshots, setSnapshots] = useState([])
      const [busy, setBusy] = useState(null)
      const [modal, setModal] = useState(null)
      const [toast, setToast] = useState(null)
      const [detail, setDetail] = useState(null)
      const [detailLoading, setDetailLoading] = useState(false)
      const [detailError, setDetailError] = useState(null)
      const [detailQuery, setDetailQuery] = useState('')
      const [query, setQuery] = useState('')
      const [settingsUrl, setSettingsUrl] = useState(bridge)
      const [settingsChecking, setSettingsChecking] = useState(false)
      const [report, setReport] = useState(null)
      const [pins, setPins] = useState(loadPins)
      const [lastApply, setLastApply] = useState({})
      const [detailTab, setDetailTab] = useState('overview')
      const [viewMode, setViewMode] = useState('timeline')
      const detailRequestRef = useRef(0)

      const online = status?.online === true

      const togglePin = useCallback((id) => {
        setPins((current) => {
          const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id]
          savePins(next)
          return next
        })
      }, [])

      const forgetApply = useCallback((id) => {
        setLastApply((current) => {
          if (!(id in current)) return current
          const next = { ...current }
          delete next[id]
          return next
        })
      }, [])

      const refresh = useCallback(async (manual = false) => {
        if (manual) setChecking(true)
        try {
          const nextStatus = await api(bridge, '/api/status', { timeout: 5000 })
          setStatus({ ...nextStatus, online: true })
          const list = await api(bridge, '/api/snapshots', { timeout: 8000 })
          setSnapshots(Array.isArray(list.snapshots) ? list.snapshots : [])
          if (manual) setToast({ kind: 'ok', text: t('toastRefreshed') })
        } catch (error) {
          setStatus({ online: false, error: messageOf(error) })
          if (manual) setToast({ kind: 'error', text: messageOf(error) })
        } finally {
          setChecking(false)
        }
      }, [bridge, t])

      useEffect(() => {
        let stopped = false
        let timer
        const tick = async () => {
          if (stopped) return
          await refresh(false)
          if (!stopped) timer = setTimeout(tick, 6000)
        }
        tick()
        return () => { stopped = true; clearTimeout(timer) }
      }, [refresh])

      useEffect(() => {
        if (!toast) return undefined
        const timer = setTimeout(() => setToast(null), toast.kind === 'error' ? 8000 : 4000)
        return () => clearTimeout(timer)
      }, [toast])

      useEffect(() => {
        setSettingsUrl(bridge)
      }, [bridge])

      const run = useCallback(async (label, operation) => {
        if (busy) return
        setBusy(label)
        try {
          await operation()
        } catch (error) {
          setToast({ kind: 'error', text: messageOf(error) })
        } finally {
          setBusy(null)
        }
      }, [busy])

      const saveCurrent = useCallback(() => {
        setReport(null)
        return run('save', async () => {
          await api(bridge, '/api/snapshots', {
            method: 'POST',
            body: { archive: false },
            timeout: 60000,
          })
          forgetApply('current')
          setToast({ kind: 'ok', text: t('toastSaved') })
          await refresh(false)
        })
      }, [bridge, forgetApply, refresh, run, t])

      const openArchive = useCallback(() => {
        const sceneName = status?.scene?.name || t('unknown')
        const stamp = new Date().toLocaleString(undefined, { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
        setModal({ type: 'archive', name: `${sceneName} ${stamp}`, note: '', selectionOnly: false, error: '' })
      }, [status, t])

      const submitArchive = useCallback(() => {
        const current = modal
        if (!current || current.type !== 'archive') return
        if (!String(current.name || '').trim()) {
          setModal({ ...current, error: t('nameRequired') })
          return
        }
        run('archive', async () => {
          await api(bridge, '/api/snapshots', {
            method: 'POST',
            body: { archive: true, name: current.name.trim(), note: current.note, selectionOnly: current.selectionOnly === true },
            timeout: 60000,
          })
          setModal(null)
          setToast({ kind: 'ok', text: t('toastArchived') })
          await refresh(false)
        })
      }, [bridge, modal, refresh, run, t])

      const openApply = useCallback((snapshot) => {
        setModal({ type: 'apply', snapshot, saveScene: true, error: '' })
      }, [])

      const confirmApply = useCallback(() => {
        const current = modal
        if (!current || current.type !== 'apply') return
        setReport(null)
        run('apply', async () => {
          const result = await api(bridge, `/api/snapshots/${encodeURIComponent(current.snapshot.id)}/apply`, {
            method: 'POST',
            body: { saveScene: current.saveScene !== false },
            timeout: 120000,
          })
          const applied = { ...(result.report || {}), snapshot: current.snapshot, saved: current.saveScene !== false }
          setLastApply(previous => ({
            ...previous,
            [current.snapshot.id]: { at: Date.now(), report: applied },
          }))
          setModal(null)
          setReport(applied)
          await refresh(false)
        })
      }, [bridge, modal, refresh, run])

      const openUpdate = useCallback((snapshot) => {
        setModal({ type: 'update', snapshot, error: '' })
      }, [])

      const confirmUpdate = useCallback(() => {
        const current = modal
        if (!current || current.type !== 'update') return
        setReport(null)
        run('update', async () => {
          await api(bridge, `/api/snapshots/${encodeURIComponent(current.snapshot.id)}/update`, {
            method: 'POST',
            body: {},
            timeout: 60000,
          })
          setModal(null)
          forgetApply(current.snapshot.id)
          setToast({ kind: 'ok', text: t('toastUpdated') })
          await refresh(false)
        })
      }, [bridge, forgetApply, modal, refresh, run, t])

      const openDelete = useCallback((snapshot) => {
        setModal({ type: 'delete', snapshot, error: '' })
      }, [])

      const confirmDelete = useCallback(() => {
        const current = modal
        if (!current || current.type !== 'delete') return
        setReport(null)
        run('delete', async () => {
          await api(bridge, `/api/snapshots/${encodeURIComponent(current.snapshot.id)}`, { method: 'DELETE' })
          setModal(null)
          forgetApply(current.snapshot.id)
          setToast({ kind: 'ok', text: t('toastDeleted') })
          await refresh(false)
        })
      }, [bridge, forgetApply, modal, refresh, run, t])

      const closeDetail = useCallback(() => {
        detailRequestRef.current += 1
        setDetailLoading(false)
        setModal(null)
      }, [])

      const openDetail = useCallback((snapshot) => {
        const requestId = detailRequestRef.current + 1
        detailRequestRef.current = requestId
        setModal({ type: 'detail', snapshot })
        setDetail(null)
        setDetailError(null)
        setDetailQuery('')
        setDetailTab('overview')
        setDetailLoading(true)
        api(bridge, `/api/snapshots/${encodeURIComponent(snapshot.id)}`, { timeout: 30000 })
          .then(result => {
            if (detailRequestRef.current !== requestId) return
            setDetail(result.snapshot)
          })
          .catch(error => {
            if (detailRequestRef.current !== requestId) return
            setDetailError(messageOf(error))
            setToast({ kind: 'error', text: messageOf(error) })
          })
          .finally(() => {
            if (detailRequestRef.current !== requestId) return
            setDetailLoading(false)
          })
      }, [bridge])

      const exportSnapshot = useCallback((snapshot) => {
        run('export', async () => {
          const result = await api(bridge, `/api/snapshots/${encodeURIComponent(snapshot.id)}`, { timeout: 30000 })
          const blob = new Blob([JSON.stringify(result.snapshot, null, 2)], { type: 'application/json' })
          const url = URL.createObjectURL(blob)
          const anchor = document.createElement('a')
          anchor.href = url
          anchor.download = `${slugOf(result.snapshot?.name || snapshot.name || snapshot.id)}.json`
          document.body.appendChild(anchor)
          anchor.click()
          anchor.remove()
          setTimeout(() => URL.revokeObjectURL(url), 1500)
        })
      }, [bridge, run])

      const applySettings = useCallback(async () => {
        const next = String(settingsUrl || '').trim().replace(/\/+$/, '')
        if (!next) {
          setModal(current => current && current.type === 'settings' ? { ...current, error: t('bridgeUrlRequired') } : current)
          return
        }

        if (next !== PROXY_BASE) {
          try {
            const parsed = new URL(next)
            if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') throw new Error('protocol')
          } catch {
            setModal(current => current && current.type === 'settings' ? { ...current, error: t('bridgeUrlRequired') } : current)
            return
          }
        }

        const changed = next !== bridge
        setSettingsChecking(true)
        try {
          await api(next, '/api/status', { timeout: 5000 })
          try { localStorage.setItem(BRIDGE_KEY, next) } catch { /* storage may be unavailable */ }
          setBridge(next)
          setModal(null)
          setToast({ kind: 'ok', text: t('toastConnected') })
          if (!changed) refresh(false)
        } catch (error) {
          setModal(current => current && current.type === 'settings' ? { ...current, error: messageOf(error) } : current)
        } finally {
          setSettingsChecking(false)
        }
      }, [bridge, refresh, settingsUrl, t])

      const copyPath = useCallback(async () => {
        const path = status?.projectPath || ''
        if (!path) return
        try {
          await navigator.clipboard.writeText(path)
          setToast({ kind: 'ok', text: t('copied') })
        } catch {
          setToast({ kind: 'error', text: path })
        }
      }, [status, t])

      const copyBridgePath = useCallback(async () => {
        const path = 'unity/Packages/com.dsh.unity-snapshot'
        try {
          await navigator.clipboard.writeText(path)
          setToast({ kind: 'ok', text: t('bridgePathCopied') })
        } catch {
          setToast({ kind: 'error', text: path })
        }
      }, [t])

      const pageOrigin = (() => {
        try { return window.location.origin || 'null' } catch { return '—' }
      })()

      const copyDiagnostics = useCallback(async () => {
        const text = [
          `transport: ${bridge}`,
          `target: ${DIRECT_BRIDGE}`,
          `pageOrigin: ${pageOrigin}`,
          `userAgent: ${navigator.userAgent}`,
          `error: ${status?.error || '(none)'}`,
        ].join('\n')
        try {
          await navigator.clipboard.writeText(text)
          setToast({ kind: 'ok', text: t('diagnosticsCopied') })
        } catch {
          setToast({ kind: 'error', text })
        }
      }, [bridge, pageOrigin, status, t])

      const list = useMemo(() => {
        const needle = query.trim().toLowerCase()
        if (!needle) return snapshots
        return snapshots.filter(snapshot => {
          const haystack = [snapshot.name, snapshot.note, snapshot.sceneName, snapshot.id].filter(Boolean).join(' ').toLowerCase()
          return haystack.includes(needle)
        })
      }, [query, snapshots])

      const timelineGroups = useMemo(() => {
        const pinSet = new Set(pins)
        const sorted = [...list].sort((left, right) => {
          const leftPinned = pinSet.has(left.id) ? 1 : 0
          const rightPinned = pinSet.has(right.id) ? 1 : 0
          if (leftPinned !== rightPinned) return rightPinned - leftPinned
          return new Date(right.updatedAt || right.createdAt).getTime() - new Date(left.updatedAt || left.createdAt).getTime()
        })
        const pinnedItems = sorted.filter(snapshot => pinSet.has(snapshot.id))
        const rest = sorted.filter(snapshot => !pinSet.has(snapshot.id))
        const buckets = { today: [], yesterday: [], earlier: [] }
        for (const snapshot of rest) buckets[dayBucket(snapshot.updatedAt || snapshot.createdAt)].push(snapshot)
        return [
          pinnedItems.length > 0 ? { key: 'pinned', label: t('pinned'), items: pinnedItems } : null,
          { key: 'today', label: t('today'), items: buckets.today },
          { key: 'yesterday', label: t('yesterday'), items: buckets.yesterday },
          { key: 'earlier', label: t('earlier'), items: buckets.earlier },
        ].filter(group => group && group.items.length > 0)
      }, [list, pins, t])

      const detailObjects = useMemo(() => {
        if (!detail) return []
        const needle = detailQuery.trim().toLowerCase()
        const objects = Array.isArray(detail.objects) ? detail.objects : []
        if (!needle) return objects
        return objects.filter(object => {
          const componentText = (object.components || []).map(component => `${component.type} ${component.typeFullName || ''}`).join(' ')
          return `${object.path || ''} ${object.name || ''} ${componentText}`.toLowerCase().includes(needle)
        })
      }, [detail, detailQuery])

      const visibleDetailObjects = detailObjects.slice(0, 80)
      const current = status?.current || null
      const statusLabel = checking ? t('checking') : online ? t('connected') : t('offline')
      const statusClass = `dsh-us-status${checking ? ' is-checking' : online ? '' : ' is-offline'}`

      const renderHeader = () => h('header', { className: 'dsh-us-header' },
        h('div', { className: 'dsh-us-heading' },
          h('div', { className: 'dsh-us-eyebrow' }, h(Icon, { name: 'cube', size: 14 }), h('span', null, 'DeepSeek Harness · Unity')),
          h('h1', { className: 'dsh-us-title' }, t('title')),
          h('p', { className: 'dsh-us-sub' }, t('subtitle'))),
        h('div', { className: 'dsh-us-header-tools' },
          h('button', { type: 'button', className: statusClass, onClick: () => refresh(true), title: t('refresh') },
            h('span', { className: 'dsh-us-dot' }),
            h('span', null, statusLabel)),
          h(IconButton, { icon: 'refresh', label: t('refresh'), onClick: () => refresh(true), disabled: checking }),
          h(Button, { variant: 'quiet', size: 'small', icon: 'network', onClick: () => setViewMode('container') }, t('containerPanel')),
          h(IconButton, { icon: 'settings', label: t('settings'), onClick: () => { setSettingsUrl(bridge); setModal({ type: 'settings' }) } })))

      const renderOffline = () => {
        const row = (label, value, mono) => h('div', { className: 'dsh-us-diag-row', key: label },
          h('span', null, label),
          h('b', { className: mono ? 'is-mono' : '' }, value))
        return h('section', { className: 'dsh-us-offline' },
          h('div', { className: 'dsh-us-offline-head' },
            h('div', { className: 'dsh-us-offline-icon' }, h(Icon, { name: 'link', size: 21 })),
            h('div', null,
              h('h2', null, t('offlineTitle')),
              h('p', null, t('offlineBody')))),
          h('div', { className: 'dsh-us-offline-steps' },
            h('div', { className: 'dsh-us-offline-step' }, h('span', { className: 'dsh-us-step-num' }, '1'), h('p', null, t('step1'))),
            h('div', { className: 'dsh-us-offline-step' }, h('span', { className: 'dsh-us-step-num' }, '2'), h('p', null, t('step2'))),
            h('div', { className: 'dsh-us-offline-step' }, h('span', { className: 'dsh-us-step-num' }, '3'), h('p', null, t('step3')))),
          h('div', { className: 'dsh-us-offline-foot' },
            h(Button, { variant: 'primary', icon: 'refresh', onClick: () => refresh(true), loading: checking }, t('retry')),
            h(Button, { icon: 'copy', onClick: copyBridgePath }, t('copyBridgePath')),
            h(Button, { icon: 'settings', onClick: () => { setSettingsUrl(bridge); setModal({ type: 'settings' }) } }, t('settings'))),
          h('details', { className: 'dsh-us-diag-details' },
            h('summary', null, t('diagnostics')),
            h('div', { className: 'dsh-us-diag-row' }, h('span', null, t('transport')), h('b', null, bridgeLabel(bridge))),
            h('div', { className: 'dsh-us-diag-row' }, h('span', null, t('pageOrigin')), h('b', { className: 'is-mono' }, pageOrigin)),
            h('div', { className: 'dsh-us-diag-row' }, h('span', null, t('unity')), h('b', { className: 'is-mono' }, DIRECT_BRIDGE)),
            status?.error ? h('div', { className: 'dsh-us-diag-error' }, status.error) : null,
            h('div', { style: { marginTop: '10px' } },
              h(Button, { size: 'small', icon: 'copy', onClick: copyDiagnostics }, t('copyDiagnostics')))))
      }

      const renderSafety = () => {
        const currentSnapshot = status?.current || null
        const dirty = status?.scene?.isDirty === true
        const tone = !currentSnapshot ? 'is-warn' : dirty ? 'is-warn' : 'is-good'
        const stateTone = !currentSnapshot ? 'is-warn' : dirty ? 'is-warn' : 'is-good'
        const stateText = !currentSnapshot
          ? t('notSavedState')
          : `${t('savedState')}${dirty ? ` · ${t('sceneModified')}` : ''}`
        const last = currentSnapshot ? lastApply[currentSnapshot.id] : null
        return h('section', { className: `dsh-us-safety ${tone}` },
          h('div', { className: 'dsh-us-safety-main' },
            h('div', { className: 'dsh-us-safety-top' },
              h('span', { className: 'dsh-us-safety-connection' }, h('span', { className: 'dsh-us-dot' }), t('connected')),
              h('span', null, '·'),
              h('span', null, status?.projectName || t('unknown')),
              h('span', null, '·'),
              h('span', null, status?.scene?.name || t('unknown')),
              h('span', null, '·'),
              h('span', null, `Unity ${status?.unityVersion || t('unknown')}`),
              h('span', { className: 'dsh-us-chip' }, /^https?:/i.test(bridge) ? t('modeDirect') : t('modeProxy'))),
            h('div', { className: 'dsh-us-safety-state' },
              h('span', { className: stateTone }, stateText),
              currentSnapshot
                ? h('span', { className: 'dsh-us-hint', style: { marginTop: 0 } }, relativeTime(currentSnapshot.updatedAt || currentSnapshot.createdAt, t))
                : null,
              last ? h(Tag, { tone: 'brand' }, t('sessionApplied')) : null),
            h('div', { className: 'dsh-us-safety-sub' },
              !currentSnapshot
                ? t('currentEmptyBody')
                : dirty ? t('sceneModified') : t('sceneClean')),
            h('div', { className: 'dsh-us-safety-path', title: status?.projectPath || '' }, status?.projectPath || '—'),
            h('div', { className: 'dsh-us-safety-stats' },
              h('span', null, h('b', null, status?.snapshotCount ?? snapshots.length), t('snapshots')),
              h('span', null, h('b', null, currentSnapshot?.objectCount ?? 0), t('objects')),
              h('span', null, h('b', null, currentSnapshot?.referenceCount ?? 0), t('references')),
              h('span', null, h('b', null, currentSnapshot?.scriptCount ?? 0), t('scripts'))),
            h('div', { className: 'dsh-us-safety-links' },
              h('button', { type: 'button', className: 'dsh-us-icon-btn', title: t('copyPath'), 'aria-label': t('copyPath'), onClick: copyPath }, h(Icon, { name: 'copy', size: 13 })),
              currentSnapshot
                ? h(Button, { variant: 'quiet', size: 'small', icon: 'eye', onClick: () => openDetail(currentSnapshot), disabled: Boolean(busy) }, t('viewDetails'))
                : null,
              currentSnapshot
                ? h(Button, { variant: 'quiet', size: 'small', icon: 'play', onClick: () => openApply(currentSnapshot), disabled: Boolean(busy) }, t('restoreCurrent'))
                : null)),
          h('div', { className: 'dsh-us-safety-actions' },
            h(Button, { variant: 'primary', icon: 'save', onClick: saveCurrent, loading: busy === 'save', disabled: !online || Boolean(busy) }, t('saveCurrent')),
            h(Button, { icon: 'archive', onClick: openArchive, disabled: !online || Boolean(busy) }, t('archiveCurrent'))))
      }

      const renderTimeline = () => h('section', { className: 'dsh-us-section' },
        h('div', { className: 'dsh-us-section-head' },
          h('h2', { className: 'dsh-us-section-title' }, h(Icon, { name: 'archive', size: 16 }), t('timeline'), h('span', { className: 'dsh-us-count' }, snapshots.length)),
          h('div', { className: 'dsh-us-toolbar' },
            h('div', { className: 'dsh-us-search' },
              h(Icon, { name: 'search', size: 14 }),
              h('input', {
                value: query,
                onChange: event => setQuery(event.target.value),
                placeholder: t('searchArchives'),
                'aria-label': t('searchArchives'),
              })))),
        timelineGroups.length === 0
          ? h(EmptyState, {
            icon: 'archive',
            title: snapshots.length === 0 ? t('archiveEmpty') : t('noMatches'),
            body: snapshots.length === 0 ? t('archiveEmptyBody') : t('searchHint'),
            action: snapshots.length === 0 ? h(Button, { variant: 'primary', icon: 'archive', onClick: openArchive, disabled: !online || Boolean(busy) }, t('archiveCurrent')) : null,
          })
          : h('div', { className: 'dsh-us-timeline' },
            timelineGroups.map(group => h('div', { className: 'dsh-us-timeline-group', key: group.key },
              h('div', { className: 'dsh-us-timeline-head' }, group.label),
              h('div', { className: 'dsh-us-list' }, group.items.map(snapshot => h(SnapshotRow, {
                key: snapshot.id,
                snapshot,
                t,
                busy: Boolean(busy),
                pinned: pins.includes(snapshot.id),
                applyInfo: lastApply[snapshot.id],
                onApply: openApply,
                onInspect: openDetail,
                onUpdate: openUpdate,
                onExport: exportSnapshot,
                onDelete: openDelete,
                onTogglePin: togglePin,
              })))))))

      const renderDetail = () => {
        const snapshot = detail || modal?.snapshot
        const objects = visibleDetailObjects

        const renderProperty = (prop) => {
          const isRef = Boolean(prop.refGlobalId || prop.refAssetPath || prop.refObjectPath)
          const value = isRef
            ? (prop.displayValue || prop.refAssetPath || prop.refObjectPath || prop.refGlobalId || '')
            : (prop.displayValue || prop.value || '')
          return h('div', { className: 'dsh-us-prop', key: prop.path },
            h('span', { className: 'dsh-us-prop-key', title: prop.path }, prop.path || prop.name),
            h('span', {
              className: `dsh-us-prop-val${isRef ? ' is-ref' : value === 'null' ? ' is-muted' : ''}`,
              title: value,
            }, isRef ? h('span', null, '↗ ', value) : value))
        }

        const renderComponent = (component) => {
          const properties = Array.isArray(component.properties) ? component.properties : []
          return h('div', { className: 'dsh-us-comp', key: component.globalId || component.type },
            h('div', { className: 'dsh-us-comp-head' },
              h(Icon, { name: 'cube', size: 12 }),
              h('span', null, component.type || t('unknown')),
              component.enabled === false ? h(Tag, { tone: 'warn' }, t('disabled')) : null,
              component.scriptGuid ? h('code', null, component.scriptGuid.slice(0, 12)) : null),
            h('div', { className: 'dsh-us-props' },
              properties.slice(0, 160).map(renderProperty),
              properties.length > 160
                ? h('div', { className: 'dsh-us-truncated' }, `… ${properties.length - 160}`)
                : null))
        }

        const renderObject = (object) => {
          const components = Array.isArray(object.components) ? object.components : []
          return h('details', { className: 'dsh-us-object', key: object.globalId || object.path },
            h('summary', null,
              h('span', { className: 'dsh-us-object-path', title: object.path }, object.path || object.name || t('unknown')),
              h('span', { className: 'dsh-us-object-meta' },
                h(Tag, null, `${components.length} ${t('components')}`),
                object.activeSelf === false ? h(Tag, { tone: 'warn' }, t('inactive')) : null)),
            h('div', { className: 'dsh-us-object-body' }, components.map(renderComponent)))
        }

        const objectsNode = objects.length === 0
          ? h(EmptyState, { icon: 'search', title: t('noMatches'), body: t('searchHint') })
          : h('div', null,
            objects.map(renderObject),
            detail && Array.isArray(detail.objects) && detail.objects.length > 80
              ? h('div', { className: 'dsh-us-truncated' }, t('objectCountLimited'))
              : null)

        const referenceRows = []
        for (const object of detail?.objects || []) {
          for (const component of object.components || []) {
            for (const prop of component.properties || []) {
              if (prop.type !== 'ObjectReference' && !prop.refGlobalId && !prop.refAssetPath && !prop.refObjectPath) continue
              referenceRows.push({ object, component, prop })
            }
          }
        }
        const referenceNeedle = detailQuery.trim().toLowerCase()
        const referencesNode = referenceRows.length === 0
          ? h(EmptyState, { icon: 'link', title: t('noReferences'), body: t('referenceHint') })
          : h('div', null,
            h('div', { className: 'dsh-us-hint', style: { marginBottom: '10px' } }, t('referenceHint')),
            referenceRows
              .filter((row) => {
                if (!referenceNeedle) return true
                const text = `${row.object.path || ''} ${row.component.type || ''} ${row.prop.name || ''} ${row.prop.displayValue || ''}`.toLowerCase()
                return text.includes(referenceNeedle)
              })
              .slice(0, 200)
              .map(({ object, component, prop }, index) => {
                const target = prop.refAssetPath || prop.refObjectPath || prop.refGlobalId || ''
                return h('div', { className: 'dsh-us-ref-row', key: `${object.globalId || object.path}-${component.type}-${prop.path}-${index}` },
                  h('div', { className: 'dsh-us-ref-head' },
                    h(Tag, null, component.type || t('unknown')),
                    h('span', null, prop.name || prop.path)),
                  h('div', { className: `dsh-us-ref-target${target ? '' : ' is-missing'}` },
                    target || t('referenceMissingTarget')),
                  h('div', { className: 'dsh-us-ref-object' }, object.path || object.name || t('unknown')))
              }))

        const scriptsNode = detail && Array.isArray(detail.scripts) && detail.scripts.length > 0
          ? h('div', { className: 'dsh-us-script-table' },
            detail.scripts.slice(0, 200).map(script => h('div', { className: 'dsh-us-script-card', key: script.guid || script.path },
              h('b', null, script.className || script.path || script.guid),
              h('code', null, script.guid || ''),
              h('span', null, [script.path, script.assembly].filter(Boolean).join(' · ')))))
          : h(EmptyState, { icon: 'cube', title: t('scriptsTitle'), body: t('noScripts') })

        const overviewNode = detail
          ? h('div', null,
            h('div', { className: 'dsh-us-detail-stats' },
              h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.objectCount ?? 0), h('span', null, t('objects'))),
              h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.componentCount ?? 0), h('span', null, t('components'))),
              h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.referenceCount ?? 0), h('span', null, t('references'))),
              h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.scriptCount ?? 0), h('span', null, t('scripts')))),
            h('div', { className: 'dsh-us-safety-path' }, `${t('scene')}: ${detail.sceneName || detail.scenePath || t('unknown')}`),
            h('div', { className: 'dsh-us-snap-stats', style: { marginTop: '12px' } },
              h('span', null, t('created'), ' ', formatFullDate(detail.createdAt)),
              h('span', null, t('updated'), ' ', formatFullDate(detail.updatedAt || detail.createdAt))),
            detail.note ? h('div', { className: 'dsh-us-snap-note' }, detail.note) : null,
            detail.warnings?.length
              ? h('details', { className: 'dsh-us-scripts', style: { marginTop: '12px' } },
                h('summary', null, `${t('warningsTitle')} (${detail.warnings.length})`),
                detail.warnings.slice(0, 40).map((warning, index) => h('div', { className: 'dsh-us-script-row', key: index }, h('span', null, warning))))
              : null)
          : null

        const tabs = [
          ['overview', t('overviewTab')],
          ['objects', t('objectsTab')],
          ['references', t('referencesTab')],
          ['scripts', t('scriptsTab')],
        ]

        const content = detailLoading
          ? h('div', { className: 'dsh-us-loading' }, h('span', { className: 'dsh-us-spin' }, h(Icon, { name: 'refresh', size: 15 })), t('loading'))
          : detailError
            ? h(EmptyState, {
              icon: 'warning',
              title: t('errorTitle'),
              body: detailError,
              action: h(Button, { icon: 'refresh', onClick: () => openDetail(snapshot) }, t('retry')),
            })
          : detail
            ? h('div', null,
              h('div', { className: 'dsh-us-tabs' }, tabs.map(([key, label]) => h('button', {
                key,
                type: 'button',
                className: `dsh-us-tab${detailTab === key ? ' is-active' : ''}`,
                onClick: () => { setDetailTab(key); setDetailQuery('') },
              }, label))),
              detailTab === 'overview'
                ? overviewNode
                : detailTab === 'objects'
                  ? h('div', null,
                    h('div', { className: 'dsh-us-search', style: { marginBottom: '12px', maxWidth: '360px' } },
                      h(Icon, { name: 'search', size: 14 }),
                      h('input', {
                        value: detailQuery,
                        onChange: event => setDetailQuery(event.target.value),
                        placeholder: t('searchObjects'),
                        'aria-label': t('searchObjects'),
                      })),
                    objectsNode)
                  : detailTab === 'references'
                    ? h('div', null,
                      h('div', { className: 'dsh-us-search', style: { marginBottom: '12px', maxWidth: '360px' } },
                        h(Icon, { name: 'search', size: 14 }),
                        h('input', {
                          value: detailQuery,
                          onChange: event => setDetailQuery(event.target.value),
                          placeholder: t('searchObjects'),
                          'aria-label': t('searchObjects'),
                        })),
                      referencesNode)
                    : scriptsNode)
            : h(EmptyState, { icon: 'warning', title: t('errorTitle'), body: t('offlineHint') })

        return h(Drawer, {
          title: t('detailTitle'),
          subtitle: snapshot ? `${snapshot.name || snapshot.id} · ${formatFullDate(snapshot.updatedAt || snapshot.createdAt)}` : undefined,
          onClose: closeDetail,
          closeLabel: t('close'),
          footer: h(Button, { onClick: () => setModal(null) }, t('close')),
        }, content)
      }

      const renderReport = () => {
        if (!report) return null
        const warnings = Array.isArray(report.warnings) ? report.warnings : []
        const missingObjects = report.missingObjects ?? 0
        const missingComponents = report.missingComponents ?? 0
        const missingProperties = report.missingProperties ?? 0
        const unresolvedReferences = report.unresolvedReferences ?? 0
        const hasProblems = missingObjects + missingComponents + missingProperties + unresolvedReferences > 0 || warnings.length > 0
        return h('section', { className: `dsh-us-result${hasProblems ? ' is-warn' : ''}`, role: 'status' },
          h(Icon, { name: hasProblems ? 'warning' : 'shield', size: 17 }),
          h('div', { className: 'dsh-us-result-main' },
            h('div', { className: 'dsh-us-result-title' },
              hasProblems ? t('applyDonePartial') : t('toastApplied'),
              report.snapshot?.name ? ` · ${report.snapshot.name}` : ''),
            h('div', { className: 'dsh-us-result-stats' },
              h('span', null, h('b', null, report.appliedObjects ?? 0), ' ', t('objects')),
              h('span', null, h('b', null, report.appliedComponents ?? 0), ' ', t('components')),
              h('span', null, h('b', null, report.appliedProperties ?? 0), ' ', t('property')),
              h('span', null, h('b', null, unresolvedReferences), ' ', t('unresolved'))),
            (missingObjects + missingComponents + missingProperties) > 0
              ? h('div', { className: 'dsh-us-hint' }, fmt(t('missingSummary'), { objects: missingObjects, components: missingComponents, properties: missingProperties }))
              : h('div', { className: 'dsh-us-hint' }, report.saved ? t('applySaved') : t('applyBackup')),
            warnings.length > 0
              ? h('details', null,
                h('summary', null, `${t('warningsTitle')} (${warnings.length})`),
                warnings.slice(0, 30).map((warning, index) => h('div', { className: 'dsh-us-script-row', key: index }, h('span', null, warning))))
              : null),
          h(IconButton, { icon: 'close', label: t('close'), onClick: () => setReport(null) }))
      }

      const renderModal = () => {
        if (!modal) return null
        if (modal.type === 'archive') {
          return h(Modal, {
            title: t('archiveTitle'),
            subtitle: t('saveHint'),
            onClose: () => setModal(null),
            closeLabel: t('close'),
            dismissible: busy !== 'archive',
            footer: [
              h(Button, { key: 'cancel', onClick: () => setModal(null), disabled: busy === 'archive' }, t('cancel')),
              h(Button, { key: 'save', variant: 'primary', icon: 'archive', onClick: submitArchive, loading: busy === 'archive' }, t('archiveAction')),
            ],
          },
          h('div', { className: 'dsh-us-field' },
            h('label', { className: 'dsh-us-label', htmlFor: 'dsh-us-name' }, t('saveName')),
            h('input', { id: 'dsh-us-name', className: 'dsh-us-input', value: modal.name || '', autoFocus: true, onChange: event => setModal({ ...modal, name: event.target.value, error: '' }) }),
            modal.error ? h('div', { className: 'dsh-us-error-text' }, modal.error) : null),
          h('div', { className: 'dsh-us-field' },
            h('label', { className: 'dsh-us-label', htmlFor: 'dsh-us-note' }, t('saveNote')),
            h('textarea', { id: 'dsh-us-note', className: 'dsh-us-textarea', value: modal.note || '', onChange: event => setModal({ ...modal, note: event.target.value }) })),
          h('label', { className: 'dsh-us-check' },
            h('input', { type: 'checkbox', checked: modal.selectionOnly === true, onChange: event => setModal({ ...modal, selectionOnly: event.target.checked }) }),
            h('span', null, t('saveSelection'))))
        }
        if (modal.type === 'apply') {
          return h(Modal, {
            title: t('applyTitle'),
            subtitle: [modal.snapshot?.name, modal.snapshot?.sceneName || modal.snapshot?.scenePath].filter(Boolean).join(' · '),
            onClose: () => setModal(null),
            closeLabel: t('close'),
            dismissible: busy !== 'apply',
            footer: [
              h(Button, { key: 'cancel', onClick: () => setModal(null), disabled: busy === 'apply' }, t('cancel')),
              h(Button, { key: 'apply', variant: 'primary', icon: 'play', onClick: confirmApply, loading: busy === 'apply' }, t('applyAction')),
            ],
          },
          h('div', { className: 'dsh-us-warnbox' }, h(Icon, { name: 'warning', size: 16 }), h('span', null, t('applyBody'))),
          modal.snapshot?.scenePath && status?.scene?.path && modal.snapshot.scenePath !== status.scene.path
            ? h('div', { className: 'dsh-us-warnbox' },
              h(Icon, { name: 'warning', size: 16 }),
              h('span', null, fmt(t('sceneMismatch'), {
                snapshot: modal.snapshot.sceneName || modal.snapshot.scenePath,
                current: status.scene.name || status.scene.path,
              })))
            : null,
          (modal.snapshot?.prefabStage === true) !== (status?.scene?.isPrefabStage === true)
            ? h('div', { className: 'dsh-us-warnbox' },
              h(Icon, { name: 'warning', size: 16 }),
              h('span', null, t('prefabMismatch')))
            : null,
          h('div', { className: 'dsh-us-snap-stats', style: { marginBottom: '14px' } },
            h('span', null, h('b', null, modal.snapshot?.objectCount ?? 0), ' ', t('objects')),
            h('span', null, h('b', null, modal.snapshot?.componentCount ?? 0), ' ', t('components')),
            h('span', null, h('b', null, modal.snapshot?.referenceCount ?? 0), ' ', t('references'))),
          h('label', { className: 'dsh-us-check' },
            h('input', { type: 'checkbox', checked: modal.saveScene !== false, disabled: busy === 'apply', onChange: event => setModal({ ...modal, saveScene: event.target.checked }) }),
            h('span', null, t('applySaveScene'))),
          h('div', { className: 'dsh-us-hint' }, busy === 'apply' ? t('applying') : t('applyBackup')))
        }
        if (modal.type === 'update') {
          return h(Modal, {
            title: t('updateTitle'),
            subtitle: modal.snapshot?.name || '',
            onClose: () => setModal(null),
            closeLabel: t('close'),
            dismissible: busy !== 'update',
            footer: [
              h(Button, { key: 'cancel', onClick: () => setModal(null), disabled: busy === 'update' }, t('cancel')),
              h(Button, { key: 'update', variant: 'primary', icon: 'update', onClick: confirmUpdate, loading: busy === 'update' }, t('updateAction')),
            ],
          }, h('div', { className: 'dsh-us-warnbox' }, h(Icon, { name: 'warning', size: 16 }), h('span', null, t('updateBody'))))
        }
        if (modal.type === 'delete') {
          return h(Modal, {
            title: t('deleteTitle'),
            subtitle: modal.snapshot?.name || '',
            onClose: () => setModal(null),
            closeLabel: t('close'),
            dismissible: busy !== 'delete',
            footer: [
              h(Button, { key: 'cancel', onClick: () => setModal(null), disabled: busy === 'delete' }, t('cancel')),
              h(Button, { key: 'delete', variant: 'danger', icon: 'trash', onClick: confirmDelete, loading: busy === 'delete' }, t('deleteAction')),
            ],
          }, h('div', { className: 'dsh-us-warnbox' }, h(Icon, { name: 'warning', size: 16 }), h('span', null, t('deleteBody'))))
        }
        if (modal.type === 'settings') {
          return h(Modal, {
            title: t('settingsTitle'),
            subtitle: t('settingsHint'),
            onClose: () => setModal(null),
            closeLabel: t('close'),
            dismissible: !settingsChecking,
            footer: [
              h(Button, { key: 'cancel', onClick: () => setModal(null), disabled: settingsChecking }, t('cancel')),
              h(Button, { key: 'save', variant: 'primary', icon: 'link', onClick: applySettings, loading: settingsChecking }, t('saveSettings')),
            ],
          },
          h('div', { className: 'dsh-us-field' },
            h('label', { className: 'dsh-us-label', htmlFor: 'dsh-us-bridge' }, t('bridgeMode')),
            h('input', {
              id: 'dsh-us-bridge',
              className: 'dsh-us-input dsh-us-mono',
              value: settingsUrl,
              autoFocus: true,
              onChange: event => { setSettingsUrl(event.target.value); setModal(current => current && current.type === 'settings' ? { ...current, error: '' } : current) },
              placeholder: PROXY_BASE,
            }),
            modal.error ? h('div', { className: 'dsh-us-error-text' }, modal.error) : null),
          h('div', { className: 'dsh-us-hint' }, t('bridgeProxyHint')),
          h('div', { className: 'dsh-us-hint', style: { marginTop: '6px' } }, t('settingsHint')))
        }
        if (modal.type === 'detail') return renderDetail()
        return null
      }

      if (viewMode === 'container') {
        return h(SnapshotContainerPage, { ...props, t, onBack: () => setViewMode('timeline') })
      }

      return h('div', { className: 'dsh-us-page' },
        h('style', null, STYLE),
        h('div', { className: 'dsh-us-shell' },
          renderHeader(),
          online ? renderSafety() : renderOffline(),
          online ? renderReport() : null,
          online ? renderTimeline() : null),
        renderModal(),
        toast ? h('div', { className: `dsh-us-toast${toast.kind === 'error' ? ' is-error' : ''}`, role: 'status' },
          h(Icon, { name: toast.kind === 'error' ? 'warning' : 'check', size: 15 }),
          h('span', null, toast.text)) : null)
    }

    /**
     * Sidebar icon for the panel entry.
     * @param {{size?: number}} props - requested icon edge.
     * @returns {any} icon element.
     */
    const CONTAINER_COLORS = [
      'var(--dsw-alias-brand-primary)',
      'var(--dsw-alias-state-success-primary)',
      'var(--dsw-alias-state-warn-primary)',
      'var(--dsw-alias-state-business-primary)',
      'var(--dsw-alias-state-error-primary)',
      'var(--dsw-alias-label-secondary)',
    ]
    const CONTAINER_OTHER = 'var(--dsw-alias-label-tertiary)'

    /**
     * Return the first path segment used as the container group.
     * @param {string} path - hierarchy path.
     * @returns {string} group name.
     */
    function topGroupOf(path) {
      const text = String(path || '').replace(/^\/+/, '')
      return text.split('/')[0] || 'Root'
    }

    /**
     * Normalize a hierarchy path for reference lookup.
     * @param {string} path - hierarchy path.
     * @returns {string} normalized path.
     */
    function normalizedPath(path) {
      return String(path || '').replace(/^\/+/, '')
    }

    /**
     * Build the current snapshot graph model from one detail payload.
     * @param {any} detail - snapshot detail.
     * @returns {any} nodes, edges, groups, scripts, and stats.
     */
    function buildContainerModel(detail) {
      const objects = Array.isArray(detail?.objects) ? detail.objects : []
      const scriptList = Array.isArray(detail?.scripts) ? detail.scripts : []
      const scriptByGuid = new Map(scriptList.map(script => [script.guid, script]))
      const usedIds = new Set()
      const byGlobalId = new Map()
      const byPath = new Map()

      const nodes = objects.map((object, index) => {
        let id = object.globalId || object.path || `object-${index + 1}`
        if (usedIds.has(id)) id = `${id}#${index + 1}`
        usedIds.add(id)
        const path = object.path || object.name || id
        const components = Array.isArray(object.components) ? object.components : []
        const scriptCounts = new Map()
        for (const component of components) {
          if (!component.scriptGuid) continue
          scriptCounts.set(component.scriptGuid, (scriptCounts.get(component.scriptGuid) || 0) + 1)
        }
        let primaryScript = ''
        let primaryCount = 0
        for (const [guid, count] of scriptCounts) {
          if (count > primaryCount) {
            primaryScript = guid
            primaryCount = count
          }
        }
        const node = {
          id,
          object,
          path,
          name: object.name || path.split('/').pop() || path,
          group: topGroupOf(path),
          components,
          componentCount: components.length,
          scriptGuids: [...scriptCounts.keys()],
          primaryScript,
          primaryScriptLabel: '',
          outDegree: 0,
          inDegree: 0,
          degree: 0,
          color: CONTAINER_OTHER,
        }
        if (object.globalId) byGlobalId.set(object.globalId, node)
        byPath.set(normalizedPath(path), node)
        return node
      })

      const nodeById = new Map(nodes.map(node => [node.id, node]))
      const edgeMap = new Map()
      const assetRefs = []
      const unresolved = []

      for (const node of nodes) {
        for (const component of node.components) {
          const properties = Array.isArray(component.properties) ? component.properties : []
          for (const property of properties) {
            const isReference = property.type === 'ObjectReference'
              || property.refGlobalId || property.refAssetPath || property.refObjectPath
            if (!isReference) continue
            const target = (property.refGlobalId && byGlobalId.get(property.refGlobalId))
              || (property.refObjectPath && byPath.get(normalizedPath(property.refObjectPath)))
              || null
            const record = {
              source: node.id,
              component: component.type || 'Component',
              scriptGuid: component.scriptGuid || '',
              property: property.name || property.path || 'reference',
              targetPath: property.refObjectPath || '',
              targetAsset: property.refAssetPath || '',
              targetGlobalId: property.refGlobalId || '',
            }
            if (target) {
              const key = `${node.id}->${target.id}`
              let edge = edgeMap.get(key)
              if (!edge) {
                edge = { id: key, source: node.id, target: target.id, kind: 'object', count: 0, properties: [] }
                edgeMap.set(key, edge)
              }
              edge.count += 1
              edge.properties.push(record)
              node.outDegree += 1
              target.inDegree += 1
            } else if (property.refAssetPath) {
              assetRefs.push({ ...record, target: property.refAssetPath })
            } else {
              unresolved.push(record)
            }
          }
        }
      }

      const edges = [...edgeMap.values()]
      for (const node of nodes) node.degree = node.outDegree + node.inDegree

      const groupMap = new Map()
      for (const node of nodes) {
        if (!groupMap.has(node.group)) groupMap.set(node.group, [])
        groupMap.get(node.group).push(node)
      }
      const groups = [...groupMap.entries()].map(([key, list]) => ({
        key,
        name: key,
        objects: [...list].sort((left, right) => left.path.localeCompare(right.path)),
        count: list.length,
        components: list.reduce((total, node) => total + node.componentCount, 0),
        refs: list.reduce((total, node) => total + node.outDegree, 0),
        color: CONTAINER_COLORS[0],
      })).sort((left, right) => right.count - left.count || left.name.localeCompare(right.name))

      const groupById = new Map(groups.map(group => [group.key, group]))
      const groupEdgeMap = new Map()
      for (const edge of edges) {
        const source = nodeById.get(edge.source)
        const target = nodeById.get(edge.target)
        if (!source || !target || source.group === target.group) continue
        const key = `${source.group}->${target.group}`
        let groupEdge = groupEdgeMap.get(key)
        if (!groupEdge) {
          groupEdge = { id: key, source: `group:${source.group}`, target: `group:${target.group}`, kind: 'group', count: 0 }
          groupEdgeMap.set(key, groupEdge)
        }
        groupEdge.count += edge.count
      }

      const scriptUsageMap = new Map()
      for (const node of nodes) {
        for (const component of node.components) {
          const guid = component.scriptGuid
          if (!guid) continue
          let usage = scriptUsageMap.get(guid)
          if (!usage) {
            const script = scriptByGuid.get(guid)
            usage = {
              guid,
              label: script?.className || script?.path || guid.slice(0, 12),
              path: script?.path || '',
              count: 0,
              objects: new Set(),
            }
            scriptUsageMap.set(guid, usage)
          }
          usage.count += 1
          usage.objects.add(node.id)
        }
      }
      const scriptUsage = [...scriptUsageMap.values()]
        .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label))
      scriptUsage.forEach((usage, index) => {
        usage.color = CONTAINER_COLORS[index % CONTAINER_COLORS.length]
        usage.objectCount = usage.objects.size
      })
      const colorByGuid = new Map(scriptUsage.map(usage => [usage.guid, usage.color]))
      for (const node of nodes) {
        node.color = colorByGuid.get(node.primaryScript) || CONTAINER_OTHER
        node.primaryScriptLabel = node.primaryScript
          ? (scriptByGuid.get(node.primaryScript)?.className || scriptByGuid.get(node.primaryScript)?.path || node.primaryScript.slice(0, 12))
          : ''
      }
      for (const group of groups) {
        const counts = new Map()
        for (const node of group.objects) {
          if (!node.primaryScript) continue
          counts.set(node.primaryScript, (counts.get(node.primaryScript) || 0) + 1)
        }
        let best = ''
        let bestCount = 0
        for (const [guid, count] of counts) {
          if (count > bestCount) {
            best = guid
            bestCount = count
          }
        }
        group.color = colorByGuid.get(best) || CONTAINER_COLORS[0]
      }

      const stats = {
        objectCount: nodes.length,
        componentCount: nodes.reduce((total, node) => total + node.componentCount, 0),
        referenceCount: detail?.referenceCount ?? (edges.reduce((total, edge) => total + edge.count, 0) + assetRefs.length + unresolved.length),
        objectRefCount: edges.reduce((total, edge) => total + edge.count, 0),
        assetRefCount: assetRefs.length,
        unresolvedCount: unresolved.length,
        scriptCount: scriptUsage.length || detail?.scriptCount || 0,
        groupCount: groups.length,
      }

      return {
        detail,
        nodes,
        edges,
        groups,
        groupEdges: [...groupEdgeMap.values()],
        scriptUsage,
        assetRefs,
        unresolved,
        stats,
      }
    }

    /**
     * Build the nodes and edges for one graph level.
     * @param {any} model - container model.
     * @param {any} options - level and filters.
     * @returns {{nodes: any[], edges: any[]}} graph view.
     */
    function buildGraphView(model, options) {
      const level = options.level || 'aggregate'
      const query = String(options.query || '').trim().toLowerCase()
      const scriptFilter = options.scriptFilter || 'all'
      const edgeType = options.edgeType || 'all'
      const nodeById = new Map(model.nodes.map(node => [node.id, node]))
      const groupById = new Map(model.groups.map(group => [group.key, group]))
      let objectNodes = []
      let graphNodes = []
      let graphEdges = []
      let focusStartId = null

      const matchesQuery = (node) => {
        if (!query) return true
        const componentText = node.components.map(component => component.type || '').join(' ')
        return `${node.path} ${node.name} ${componentText}`.toLowerCase().includes(query)
      }
      const matchesScript = (node) => scriptFilter === 'all' || node.scriptGuids.includes(scriptFilter)

      if (level === 'aggregate') {
        const visibleGroups = model.groups.filter(group => {
          if (scriptFilter !== 'all' && !group.objects.some(matchesScript)) return false
          if (query && !group.name.toLowerCase().includes(query) && !group.objects.some(matchesQuery)) return false
          return true
        })
        const visibleKeys = new Set(visibleGroups.map(group => group.key))
        graphNodes = visibleGroups.map(group => ({
          id: `group:${group.key}`,
          groupId: group.key,
          kind: 'group',
          label: group.name,
          color: group.color,
          count: group.count,
          components: group.components,
          refs: group.refs,
          degree: group.refs,
        }))
        if (edgeType !== 'asset') {
          graphEdges = model.groupEdges
            .filter(edge => visibleKeys.has(edge.source.slice(6)) && visibleKeys.has(edge.target.slice(6)))
            .map(edge => ({ ...edge }))
        }
      } else {
        let startId = options.selectedId
        if (level === 'objects') {
          const group = groupById.get(options.groupId)
          objectNodes = group ? [...group.objects] : [...model.nodes]
        } else {
          if (!nodeById.has(startId)) {
            startId = [...model.nodes].sort((left, right) => right.degree - left.degree)[0]?.id
          }
          focusStartId = startId
          const adjacency = new Map()
          for (const edge of model.edges) {
            if (!adjacency.has(edge.source)) adjacency.set(edge.source, new Set())
            adjacency.get(edge.source).add(edge.target)
            if (options.reverse) {
              if (!adjacency.has(edge.target)) adjacency.set(edge.target, new Set())
              adjacency.get(edge.target).add(edge.source)
            }
          }
          const visibleIds = new Set(startId ? [startId] : [])
          let frontier = startId ? [startId] : []
          for (let depth = 0; depth < (options.hops === 2 ? 2 : 1); depth++) {
            const next = []
            for (const id of frontier) {
              for (const neighbor of adjacency.get(id) || []) {
                if (visibleIds.has(neighbor)) continue
                visibleIds.add(neighbor)
                next.push(neighbor)
              }
            }
            frontier = next
          }
          objectNodes = [...visibleIds].map(id => nodeById.get(id)).filter(Boolean)
        }

        objectNodes = objectNodes.filter(node => matchesQuery(node) && matchesScript(node))
        if (options.hideIsolated) {
          const linked = new Set()
          for (const edge of model.edges) {
            if (objectNodes.some(node => node.id === edge.source) && objectNodes.some(node => node.id === edge.target)) {
              linked.add(edge.source)
              linked.add(edge.target)
            }
          }
          objectNodes = objectNodes.filter(node => linked.has(node.id))
        }

        const visibleIds = new Set(objectNodes.map(node => node.id))
        graphNodes = objectNodes.map(node => ({
          id: node.id,
          kind: 'object',
          object: node,
          label: node.name,
          color: node.color,
          count: node.componentCount,
          degree: node.degree,
          outDegree: node.outDegree,
          inDegree: node.inDegree,
        }))
        if (edgeType !== 'asset') {
          graphEdges = model.edges
            .filter(edge => visibleIds.has(edge.source) && visibleIds.has(edge.target))
            .map(edge => ({ ...edge }))
        }

        if (options.showScripts) {
          const scriptIds = new Set()
          for (const node of objectNodes) {
            for (const guid of node.scriptGuids) {
              const usage = model.scriptUsage.find(item => item.guid === guid)
              const id = `script:${guid}`
              if (!scriptIds.has(id)) {
                scriptIds.add(id)
                graphNodes.push({
                  id,
                  kind: 'script',
                  label: usage?.label || guid.slice(0, 12),
                  color: usage?.color || CONTAINER_OTHER,
                  count: usage?.objectCount || 0,
                  degree: usage?.objectCount || 0,
                })
              }
              graphEdges.push({
                id: `uses:${node.id}:${guid}`,
                source: node.id,
                target: id,
                kind: 'uses',
                count: 1,
              })
            }
          }
        }

        if (options.showAssets && edgeType !== 'object') {
          const assetIds = new Set()
          const assetEdges = new Map()
          for (const ref of model.assetRefs) {
            if (!visibleIds.has(ref.source)) continue
            const id = `asset:${ref.target}`
            if (!assetIds.has(id)) {
              assetIds.add(id)
              graphNodes.push({
                id,
                kind: 'asset',
                label: ref.target.split('/').pop() || ref.target,
                color: 'var(--dsw-alias-state-business-primary)',
                count: 1,
                degree: 1,
              })
            }
            const edgeKey = `${ref.source}->${id}`
            const edge = assetEdges.get(edgeKey) || {
              id: edgeKey,
              source: ref.source,
              target: id,
              kind: 'asset',
              count: 0,
            }
            edge.count += 1
            assetEdges.set(edgeKey, edge)
          }
          graphEdges.push(...assetEdges.values())
        }
      }

      return { nodes: graphNodes, edges: graphEdges, level, selectedId: focusStartId || options.selectedId }
    }

    /**
     * Compute a deterministic force layout for a graph view.
     * @param {{nodes: any[], edges: any[]}} graph - graph view.
     * @param {string} selectedId - selected object id.
     * @returns {Map<string, {x: number, y: number}>} positions.
     */
    function layoutGraph(graph, selectedId) {
      const width = 1000
      const height = 640
      const nodes = graph.nodes
      const count = nodes.length
      if (count === 0) return new Map()
      const positions = nodes.map((node, index) => {
        const angle = (Math.PI * 2 * index) / count - Math.PI / 2
        const radius = Math.min(width, height) * (count <= 18 ? 0.28 : 0.34)
        return {
          x: width / 2 + Math.cos(angle) * radius,
          y: height / 2 + Math.sin(angle) * radius,
        }
      })
      const indexById = new Map(nodes.map((node, index) => [node.id, index]))
      const links = graph.edges
        .map(edge => ({ source: indexById.get(edge.source), target: indexById.get(edge.target) }))
        .filter(link => link.source !== undefined && link.target !== undefined)
      const adjacency = new Map()
      for (const edge of graph.edges) {
        if (!adjacency.has(edge.source)) adjacency.set(edge.source, [])
        if (!adjacency.has(edge.target)) adjacency.set(edge.target, [])
        adjacency.get(edge.source).push(edge.target)
        adjacency.get(edge.target).push(edge.source)
      }
      const depthById = new Map()
      for (const node of [...nodes].sort((left, right) => (right.degree || 0) - (left.degree || 0))) {
        if (depthById.has(node.id)) continue
        depthById.set(node.id, 0)
        const queue = [node.id]
        while (queue.length > 0) {
          const current = queue.shift()
          for (const neighbor of adjacency.get(current) || []) {
            if (depthById.has(neighbor)) continue
            depthById.set(neighbor, depthById.get(current) + 1)
            queue.push(neighbor)
          }
        }
      }
      const columns = new Map()
      for (const node of nodes) {
        const depth = depthById.get(node.id) ?? 0
        if (!columns.has(depth)) columns.set(depth, [])
        columns.get(depth).push(node)
      }
      const columnCount = Math.max(1, ...[...columns.values()].map(list => list.length))
      const xGap = 238
      const yGap = 58
      const startY = 270
      for (const [depth, list] of columns) {
        list.sort((left, right) => (right.degree || 0) - (left.degree || 0))
        const offset = ((columnCount - list.length) * yGap) / 2
        list.forEach((node, index) => {
          positions[indexById.get(node.id)] = {
            x: 92 + depth * xGap,
            y: startY + offset + index * yGap,
          }
        })
      }
      return new Map(nodes.map((node, index) => [node.id, positions[index]]))
      const allGroups = count > 2 && nodes.every(node => node.kind === 'group')
      if (allGroups) {
        const columns = Math.ceil(Math.sqrt(count * 1.35))
        const rows = Math.ceil(count / columns)
        const gapX = 154
        const gapY = 104
        const startX = (width - (columns - 1) * gapX) / 2
        const startY = (height - (rows - 1) * gapY) / 2
        return new Map(nodes.map((node, index) => [
          node.id,
          {
            x: startX + (index % columns) * gapX,
            y: startY + Math.floor(index / columns) * gapY,
          },
        ]))
      }
      const iterations = count > 80 ? 70 : 110
      for (let iteration = 0; iteration < iterations; iteration++) {
        const displacement = positions.map(() => ({ x: 0, y: 0 }))
        for (let i = 0; i < count; i++) {
          for (let j = i + 1; j < count; j++) {
            const dx = positions[i].x - positions[j].x
            const dy = positions[i].y - positions[j].y
            const distance = Math.max(12, Math.sqrt(dx * dx + dy * dy))
            const force = (count > 80 ? 1800 : 5200) / (distance * distance)
            const fx = (dx / distance) * force
            const fy = (dy / distance) * force
            displacement[i].x += fx
            displacement[i].y += fy
            displacement[j].x -= fx
            displacement[j].y -= fy
          }
        }
        for (const link of links) {
          const dx = positions[link.target].x - positions[link.source].x
          const dy = positions[link.target].y - positions[link.source].y
          const distance = Math.max(1, Math.sqrt(dx * dx + dy * dy))
          const force = (distance - (count > 80 ? 52 : 92)) * 0.012
          const fx = (dx / distance) * force
          const fy = (dy / distance) * force
          displacement[link.source].x += fx
          displacement[link.source].y += fy
          displacement[link.target].x -= fx
          displacement[link.target].y -= fy
        }
        for (let i = 0; i < count; i++) {
          displacement[i].x += (width / 2 - positions[i].x) * 0.002
          displacement[i].y += (height / 2 - positions[i].y) * 0.002
          const limit = 12
          const length = Math.max(1, Math.sqrt(displacement[i].x ** 2 + displacement[i].y ** 2))
          const scale = Math.min(1, limit / length)
          positions[i].x = Math.min(width - 42, Math.max(42, positions[i].x + displacement[i].x * scale))
          positions[i].y = Math.min(height - 42, Math.max(42, positions[i].y + displacement[i].y * scale))
        }
      }
      if (selectedId && indexById.has(selectedId)) {
        const selected = positions[indexById.get(selectedId)]
        const dx = width / 2 - selected.x
        const dy = height / 2 - selected.y
        for (const position of positions) {
          position.x += dx * 0.82
          position.y += dy * 0.82
        }
      }
      return new Map(nodes.map((node, index) => [node.id, positions[index]]))
    }

    /**
     * Render the current-snapshot container page.
     * @param {any} props - slot props and translator.
     * @returns {any} page element.
     */
    function SnapshotContainerPage(props) {
      const t = props.t
      const onBack = props.onBack
      const [bridge] = useState(() => {
        try { return localStorage.getItem(BRIDGE_KEY) || DEFAULT_BRIDGE } catch { return DEFAULT_BRIDGE }
      })
      const [status, setStatus] = useState(null)
      const [detail, setDetail] = useState(null)
      const [checking, setChecking] = useState(true)
      const [error, setError] = useState(null)
      const [mode, setMode] = useState('graph')
      const [graphLevel, setGraphLevel] = useState('aggregate')
      const [groupId, setGroupId] = useState(null)
      const [selectedId, setSelectedId] = useState(null)
      const [query, setQuery] = useState('')
      const [scriptFilter, setScriptFilter] = useState('all')
      const [edgeType, setEdgeType] = useState('all')
      const [showScripts, setShowScripts] = useState(false)
      const [showAssets, setShowAssets] = useState(false)
      const [hops, setHops] = useState(1)
      const [reverse, setReverse] = useState(true)
      const [hideIsolated, setHideIsolated] = useState(true)
      const [onlySelectedEdges, setOnlySelectedEdges] = useState(true)
      const [hoverNode, setHoverNode] = useState(null)
      const [hoverEdge, setHoverEdge] = useState(null)
      const [camera, setCamera] = useState({ scale: 1, x: 0, y: 0 })
      const [inspectorOpen, setInspectorOpen] = useState(false)
      const dragRef = useRef(null)
      const graphSvgRef = useRef(null)

      const online = status?.online === true
      const current = status?.current || null

      const refresh = useCallback(async () => {
        setChecking(true)
        setError(null)
        try {
          const nextStatus = await api(bridge, '/api/status', { timeout: 5000 })
          setStatus({ ...nextStatus, online: true })
          if (nextStatus.current) {
            const result = await api(bridge, '/api/snapshots/current', { timeout: 30000 })
            setDetail(result.snapshot || result)
          } else {
            setDetail(null)
          }
        } catch (failure) {
          setStatus({ online: false, error: messageOf(failure) })
          setDetail(null)
          setError(messageOf(failure))
        } finally {
          setChecking(false)
        }
      }, [bridge])

      useEffect(() => { void refresh() }, [refresh])

      const model = useMemo(() => buildContainerModel(detail), [detail])
      const selectedNode = model.nodes.find(node => node.id === selectedId) || null
      const activeGroup = model.groups.find(group => group.key === groupId) || null
      const graph = useMemo(() => {
        const needle = query.trim().toLowerCase()
        let visible = model.nodes
        if (needle) {
          const matches = new Set(model.nodes.filter(node => {
            const components = node.components.map(component => component.type || '').join(' ')
            return `${node.path} ${node.name} ${components}`.toLowerCase().includes(needle)
          }).map(node => node.id))
          for (const edge of model.edges) {
            if (matches.has(edge.source)) matches.add(edge.target)
            if (matches.has(edge.target)) matches.add(edge.source)
          }
          visible = model.nodes.filter(node => matches.has(node.id))
        }
        const visibleIds = new Set(visible.map(node => node.id))
        const edges = model.edges
          .filter(edge => visibleIds.has(edge.source) && visibleIds.has(edge.target))
          .map(edge => ({ ...edge }))
        const adjacency = new Map()
        for (const edge of edges) {
          if (!adjacency.has(edge.source)) adjacency.set(edge.source, [])
          if (!adjacency.has(edge.target)) adjacency.set(edge.target, [])
          adjacency.get(edge.source).push(edge.target)
          adjacency.get(edge.target).push(edge.source)
        }
        const roots = new Set()
        const seen = new Set()
        for (const node of [...visible].sort((left, right) => right.degree - left.degree)) {
          if (seen.has(node.id)) continue
          roots.add(node.id)
          seen.add(node.id)
          const queue = [node.id]
          while (queue.length > 0) {
            const current = queue.shift()
            for (const neighbor of adjacency.get(current) || []) {
              if (seen.has(neighbor)) continue
              seen.add(neighbor)
              queue.push(neighbor)
            }
          }
        }
        return {
          level: 'all',
          selectedId: null,
          roots,
          nodes: visible.map(node => ({
            id: node.id,
            kind: 'object',
            object: node,
            label: node.name,
            color: node.color,
            count: node.componentCount,
            degree: node.degree,
            outDegree: node.outDegree,
            inDegree: node.inDegree,
          })),
          edges,
        }
      }, [model, query])
      useEffect(() => {
        if (!selectedId) return
        if (!graph.nodes.some(node => node.id === selectedId)) {
          setSelectedId(null)
          setInspectorOpen(false)
        }
      }, [graph, selectedId])
      const positions = useMemo(() => layoutGraph(graph, null), [graph])
      const graphSize = useMemo(() => {
        const points = [...positions.values()]
        if (points.length === 0) return { width: 1000, height: 640 }
        return {
          width: Math.max(1000, Math.ceil(Math.max(...points.map(point => point.x)) + 120)),
          height: Math.max(640, Math.ceil(Math.max(...points.map(point => point.y)) + 120)),
        }
      }, [positions])

      useEffect(() => {
        setCamera({ scale: 1, x: 0, y: 0 })
      }, [mode, graphLevel, groupId])

      const zoomCamera = (factor, centerX = graphSize.width / 2, centerY = graphSize.height / 2) => {
        setCamera((currentCamera) => {
          const scale = Math.min(2.8, Math.max(0.4, currentCamera.scale * factor))
          const ratio = scale / currentCamera.scale
          return {
            scale,
            x: centerX - ratio * (centerX - currentCamera.x),
            y: centerY - ratio * (centerY - currentCamera.y),
          }
        })
      }

      const fitCamera = () => {
        if (positions.size === 0) {
          setCamera({ scale: 1, x: 0, y: 0 })
          return
        }
        const points = [...positions.values()]
        const minX = Math.min(...points.map(point => point.x))
        const maxX = Math.max(...points.map(point => point.x))
        const minY = Math.min(...points.map(point => point.y))
        const maxY = Math.max(...points.map(point => point.y))
        const scale = Math.min(2.2, Math.max(0.4, Math.min(
          (graphSize.width - 100) / Math.max(1, maxX - minX + 150),
          (graphSize.height - 80) / Math.max(1, maxY - minY + 150),
        )))
        setCamera({
          scale,
          x: graphSize.width / 2 - ((minX + maxX) / 2) * scale,
          y: graphSize.height / 2 - ((minY + maxY) / 2) * scale,
        })
      }

      const resetCamera = () => setCamera({ scale: 1, x: 0, y: 0 })

      useEffect(() => {
        const node = graphSvgRef.current
        if (!node) return undefined
        const onWheel = (event) => {
          event.preventDefault()
          const rect = node.getBoundingClientRect()
          const centerX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * graphSize.width
          const centerY = ((event.clientY - rect.top) / Math.max(1, rect.height)) * graphSize.height
          setCamera((currentCamera) => {
            const nextScale = Math.min(2.8, Math.max(0.4, currentCamera.scale * (event.deltaY > 0 ? 0.88 : 1.12)))
            const ratio = nextScale / currentCamera.scale
            return {
              scale: nextScale,
              x: centerX - ratio * (centerX - currentCamera.x),
              y: centerY - ratio * (centerY - currentCamera.y),
            }
          })
        }
        node.addEventListener('wheel', onWheel, { passive: false })
        return () => node.removeEventListener('wheel', onWheel)
      }, [mode, graphLevel])

      const onGraphPointerDown = (event) => {
        if (event.target?.dataset?.graphBg !== 'true') return
        event.preventDefault()
        dragRef.current = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          camera,
        }
        if (event.currentTarget.setPointerCapture) event.currentTarget.setPointerCapture(event.pointerId)
      }

      const onGraphPointerMove = (event) => {
        const drag = dragRef.current
        if (!drag) return
        event.preventDefault()
        const rect = event.currentTarget.getBoundingClientRect()
        const dx = ((event.clientX - drag.startX) / Math.max(1, rect.width)) * graphSize.width
        const dy = ((event.clientY - drag.startY) / Math.max(1, rect.height)) * graphSize.height
        setCamera({
          scale: drag.camera.scale,
          x: drag.camera.x + dx,
          y: drag.camera.y + dy,
        })
      }

      const onGraphPointerUp = (event) => {
        if (!dragRef.current) return
        dragRef.current = null
        if (event.currentTarget.releasePointerCapture) event.currentTarget.releasePointerCapture(event.pointerId)
      }

      const centerOnNode = (id) => {
        const position = positions.get(id)
        if (!position) return
        setCamera((currentCamera) => {
          const scale = Math.max(currentCamera.scale, 1.15)
          return {
            scale,
            x: graphSize.width / 2 - position.x * scale,
            y: graphSize.height / 2 - position.y * scale,
          }
        })
      }

      const filteredGroups = useMemo(() => {
        const needle = query.trim().toLowerCase()
        return model.groups.map(group => {
          const objects = group.objects.filter(node => {
            if (scriptFilter !== 'all' && !node.scriptGuids.includes(scriptFilter)) return false
            if (!needle) return true
            const componentText = node.components.map(component => component.type || '').join(' ')
            return `${node.path} ${node.name} ${componentText}`.toLowerCase().includes(needle)
          })
          return { ...group, objects, visibleCount: objects.length }
        }).filter(group => group.visibleCount > 0)
      }, [model, query, scriptFilter])

      const selectObject = (id) => {
        setSelectedId(id)
      }

      const saveCurrent = useCallback(async () => {
        setChecking(true)
        setError(null)
        try {
          await api(bridge, '/api/snapshots', {
            method: 'POST',
            body: { archive: false },
            timeout: 60000,
          })
          await refresh()
        } catch (failure) {
          setError(messageOf(failure))
          setChecking(false)
        }
      }, [bridge, refresh])

      const openFocus = (id) => {
        setSelectedId(id)
        setInspectorOpen(true)
        setMode('graph')
        setGraphLevel('focus')
      }

      const hubOfGroup = (key) => {
        const group = model.groups.find(item => item.key === key)
        return group ? [...group.objects].sort((left, right) => right.degree - left.degree)[0]?.id || null : null
      }

      const openGroup = (key) => {
        setGroupId(key)
        setGraphLevel('objects')
        setSelectedId(hubOfGroup(key))
        setInspectorOpen(false)
      }

      const graphLabel = graphLevel === 'aggregate'
        ? t('containerAggregate')
        : graphLevel === 'focus'
          ? t('containerFocusLevel')
          : (activeGroup?.name || t('containerObjectsLevel'))

      const renderStats = () => h('div', { className: 'dsh-us-container-stats' },
        [{ value: model.stats.objectCount, label: t('objects') },
          { value: model.stats.componentCount, label: t('components') },
          { value: model.stats.objectRefCount, label: t('containerObjectRefs') },
          { value: model.stats.assetRefCount, label: t('containerAssetRefs') },
          { value: model.stats.unresolvedCount, label: t('containerUnresolved'), warn: model.stats.unresolvedCount > 0 },
          { value: model.stats.scriptCount, label: t('scripts') },
          { value: model.stats.groupCount, label: t('containerGroups') }].map(item =>
          h('span', { key: item.label, className: item.warn ? 'is-warn' : undefined }, h('b', null, item.value), ' ', item.label)))

      const renderToolbar = () => h('div', { className: 'dsh-us-container-toolbar' },
        h('div', { className: 'dsh-us-search is-compact' },
          h(Icon, { name: 'search', size: 13 }),
          h('input', {
            value: query,
            onChange: event => setQuery(event.target.value),
            placeholder: t('searchObjects'),
            'aria-label': t('searchObjects'),
          }),
          query ? h('button', {
            type: 'button',
            className: 'dsh-us-search-clear',
            title: t('clearSearch'),
            'aria-label': t('clearSearch'),
            onClick: () => setQuery(''),
          }, '×') : null))

      const renderGrid = () => {
        const groupsNode = filteredGroups.length === 0
          ? h(EmptyState, { icon: 'search', title: t('containerNoMatches'), body: t('searchHint') })
          : filteredGroups.map(group => {
            const tiles = group.objects.map(node => h('button', {
              key: node.id,
              type: 'button',
              className: `dsh-us-object-tile${selectedId === node.id ? ' is-selected' : ''}`,
              style: { '--dsh-us-node-color': node.color },
              title: `${node.path} · ${node.componentCount} ${t('components')} · ${node.outDegree} ${t('references')}${node.primaryScriptLabel ? ` · ${node.primaryScriptLabel}` : ''}`,
              onClick: () => selectObject(node.id),
            },
            h('span', { className: 'dsh-us-object-tile-bars' },
              Array.from({ length: Math.min(4, Math.max(1, node.componentCount)) }, (_, index) =>
                h('i', { key: index, className: 'dsh-us-object-tile-bar' }))),
            h('span', { className: 'dsh-us-object-tile-dots' },
              Array.from({ length: Math.min(3, Math.max(0, node.outDegree)) }, (_, index) =>
                h('i', { key: index })))))
            return h('section', { className: 'dsh-us-container-group', key: group.key },
              h('div', { className: 'dsh-us-container-group-head' },
                h('span', null, group.name),
                h('b', null, group.visibleCount),
                h('span', { className: 'dsh-us-container-group-meta' },
                  `${group.components} ${t('components')} · ${group.refs} ${t('references')}`)),
              h('div', { className: 'dsh-us-object-tiles' }, tiles))
          })
        return h('div', { className: 'dsh-us-container-grid-layout' },
          h('div', { className: 'dsh-us-container-groups' }, groupsNode),
          renderInspector())
      }

      const renderGraphControls = () => h('div', { className: 'dsh-us-graph-controls' },
        h('div', { className: 'dsh-us-graph-levels' },
          h('button', {
            type: 'button',
            className: `dsh-us-graph-level${graphLevel === 'aggregate' ? ' is-active' : ''}`,
            onClick: () => { setGraphLevel('aggregate'); setGroupId(null); setSelectedId(null); setInspectorOpen(false) },
          }, t('containerAggregate')),
          h('button', {
            type: 'button',
            className: `dsh-us-graph-level${graphLevel === 'objects' ? ' is-active' : ''}`,
            disabled: model.groups.length === 0,
            onClick: () => {
              const key = groupId || model.groups[0]?.key || null
              setGraphLevel('objects')
              setGroupId(key)
              setSelectedId(hubOfGroup(key))
            },
          }, t('containerObjectsLevel')),
          h('button', {
            type: 'button',
            className: `dsh-us-graph-level${graphLevel === 'focus' ? ' is-active' : ''}`,
            disabled: model.nodes.length === 0,
            onClick: () => {
              setGraphLevel('focus')
              if (!selectedId) setSelectedId([...model.nodes].sort((left, right) => right.degree - left.degree)[0]?.id || null)
            },
          }, t('containerFocusLevel'))),
        h('div', { className: 'dsh-us-graph-toggles' },
          h('button', { type: 'button', className: `dsh-us-container-toggle${showScripts ? ' is-on' : ''}`, 'aria-pressed': showScripts, onClick: () => setShowScripts(value => !value) }, t('containerShowScripts')),
          h('button', { type: 'button', className: `dsh-us-container-toggle${showAssets ? ' is-on' : ''}`, 'aria-pressed': showAssets, onClick: () => setShowAssets(value => !value) }, t('containerShowAssets')),
          h('button', { type: 'button', className: `dsh-us-container-toggle${reverse ? ' is-on' : ''}`, 'aria-pressed': reverse, onClick: () => setReverse(value => !value) }, t('containerReverse')),
          h('button', { type: 'button', className: `dsh-us-container-toggle${hideIsolated ? ' is-on' : ''}`, 'aria-pressed': hideIsolated, onClick: () => setHideIsolated(value => !value) }, t('containerHideIsolated')),
          h('button', { type: 'button', className: `dsh-us-container-toggle${onlySelectedEdges ? ' is-on' : ''}`, 'aria-pressed': onlySelectedEdges, onClick: () => setOnlySelectedEdges(value => !value) }, t('containerOnlySelectedEdges')),
          graphLevel === 'focus' ? h('div', { className: 'dsh-us-hop-switch' },
            h('button', { type: 'button', className: hops === 1 ? 'is-active' : '', onClick: () => setHops(1) }, t('containerHops1')),
            h('button', { type: 'button', className: hops === 2 ? 'is-active' : '', onClick: () => setHops(2) }, t('containerHops2'))) : null),
        graphLevel === 'aggregate' ? null : h('div', { className: 'dsh-us-graph-breadcrumb' },
          h('button', { type: 'button', onClick: () => { setGraphLevel('aggregate'); setGroupId(null); setSelectedId(null); setInspectorOpen(false) } }, t('containerAllGroups')),
          activeGroup ? h('span', null, '›') : null,
          activeGroup ? h('button', { type: 'button', onClick: () => { setGraphLevel('objects'); setSelectedId(hubOfGroup(activeGroup.key)) } }, activeGroup.name) : null,
          selectedNode ? h('span', null, '›') : null,
          selectedNode ? h('span', { className: 'is-current' }, selectedNode.name) : null))

      const renderGraph = () => {
        const nodeById = new Map(graph.nodes.map(node => [node.id, node]))
        const nodeRadius = (node) => node.kind === 'group'
          ? Math.min(42, 20 + Math.sqrt(node.count || 1) * 4)
          : node.kind === 'script' || node.kind === 'asset'
            ? 15
            : Math.min(28, 12 + Math.sqrt(node.degree || 1) * 3)
        const edgePath = (edge) => {
          const source = positions.get(edge.source)
          const target = positions.get(edge.target)
          if (!source || !target) return ''
          const sourceNode = nodeById.get(edge.source)
          const targetNode = nodeById.get(edge.target)
          const sourceRadius = sourceNode ? nodeRadius(sourceNode) : 10
          const targetRadius = targetNode ? nodeRadius(targetNode) : 10
          const dx = target.x - source.x
          const dy = target.y - source.y
          const distance = Math.max(1, Math.sqrt(dx * dx + dy * dy))
          const ux = dx / distance
          const uy = dy / distance
          const startX = source.x + ux * sourceRadius
          const startY = source.y + uy * sourceRadius
          const endX = target.x - ux * (targetRadius + 7)
          const endY = target.y - uy * (targetRadius + 7)
          const curve = Math.min(28, Math.max(7, distance * 0.08))
          const mx = (startX + endX) / 2 - uy * curve
          const my = (startY + endY) / 2 + ux * curve
          return `M ${startX} ${startY} Q ${mx} ${my} ${endX} ${endY}`
        }
        const visibleEdges = graph.edges
        if (graph.nodes.length === 0) {
          return h('div', { className: 'dsh-us-graph-empty' },
            h(Icon, { name: 'search', size: 20 }),
            h('p', null, t('containerNoMatches')),
            query ? h(Button, { size: 'small', icon: 'close', onClick: () => setQuery('') }, t('clearSearch')) : null)
        }
        const nodeLabelVisible = (node) => graph.roots?.has(node.id) || node.id === selectedId || hoverNode === node.id || node.degree >= 8
        return h('div', { className: 'dsh-us-graph-canvas' },
          h('svg', {
            className: 'dsh-us-graph-svg',
            viewBox: `0 0 ${graphSize.width} ${graphSize.height}`,
            role: 'img',
            'aria-label': t('containerGraph'),
            onDragStart: (event) => event.preventDefault(),
          },
          h('defs', null,
            h('marker', { id: 'dsh-us-graph-arrow', viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' },
              h('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: 'var(--dsw-alias-label-tertiary)' })),
            h('pattern', { id: 'dsh-us-graph-dots', width: '24', height: '24', patternUnits: 'userSpaceOnUse' },
              h('circle', { cx: '1', cy: '1', r: '1', fill: 'var(--dsw-alias-border-l1)' }))),
          h('rect', { x: 0, y: 0, width: graphSize.width, height: graphSize.height, fill: 'url(#dsh-us-graph-dots)' }),
          h('g', null,
          visibleEdges.map(edge => {
            const source = nodeById.get(edge.source)
            const color = edge.kind === 'uses'
              ? (source?.color || CONTAINER_COLORS[1])
              : edge.kind === 'asset'
                ? 'var(--dsw-alias-state-business-primary)'
                : (source?.color || 'var(--dsw-alias-brand-primary)')
            const active = hoverEdge === edge.id
            const touchesSelected = selectedId !== null && (edge.source === selectedId || edge.target === selectedId)
            const dimmed = hoverNode && edge.source !== hoverNode && edge.target !== hoverNode
            return h('path', {
              key: edge.id,
              d: edgePath(edge),
              fill: 'none',
              stroke: color,
              strokeWidth: active ? 2.8 : touchesSelected ? 2 : 1.1,
              strokeDasharray: edge.kind === 'uses' ? '5 5' : undefined,
              opacity: dimmed ? 0.12 : touchesSelected ? 0.9 : 0.38,
              markerEnd: 'url(#dsh-us-graph-arrow)',
              onMouseEnter: () => setHoverEdge(edge.id),
              onMouseLeave: () => setHoverEdge(null),
              style: { cursor: 'pointer' },
            },
            h('title', null, `${source?.label || edge.source} → ${nodeById.get(edge.target)?.label || edge.target}${edge.count > 1 ? ` ×${edge.count}` : ''}`))
          }),
          graph.nodes.map(node => {
            const position = positions.get(node.id)
            if (!position) return null
            const radius = nodeRadius(node)
            const isSelected = node.id === selectedId
            const isHovered = node.id === hoverNode
            const opacity = hoverNode && !isHovered && !graph.edges.some(edge => (edge.source === hoverNode && edge.target === node.id) || (edge.target === hoverNode && edge.source === node.id)) ? 0.3 : 1
            const interactive = node.kind === 'object' || node.kind === 'group'
            const common = {
              key: node.id,
              className: 'dsh-us-graph-node',
              transform: `translate(${position.x} ${position.y})`,
              opacity,
              tabIndex: interactive ? 0 : -1,
              role: interactive ? 'button' : undefined,
              'aria-label': `${node.kind === 'group' ? t('containerGroupNode') : t('containerObjectNode')}: ${node.label}`,
              style: { cursor: interactive ? 'pointer' : 'default' },
              onMouseEnter: () => setHoverNode(node.id),
              onMouseLeave: () => setHoverNode(null),
              onClick: () => {
                if (node.kind === 'group') openGroup(node.groupId)
                else if (node.kind === 'object') {
                  setSelectedId(node.id)
                  setInspectorOpen(true)
                }
              },
              onKeyDown: (event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return
                event.preventDefault()
                if (node.kind === 'group') openGroup(node.groupId)
                else if (node.kind === 'object') {
                  setSelectedId(node.id)
                  setInspectorOpen(true)
                }
              },
            }
            const shape = node.kind === 'group'
              ? h('rect', { x: -radius - 14, y: -radius * 0.62, width: (radius + 14) * 2, height: radius * 1.24, rx: 12, fill: 'var(--dsw-alias-bg-layer-1)', stroke: node.color, strokeWidth: isSelected ? 3 : 1.5 })
              : node.kind === 'script'
                ? h('polygon', { points: `0,${-radius} ${radius},0 0,${radius} ${-radius},0`, fill: 'var(--dsw-alias-bg-layer-1)', stroke: node.color, strokeWidth: isHovered ? 3 : 2 })
                : node.kind === 'asset'
                  ? h('rect', { x: -radius, y: -radius, width: radius * 2, height: radius * 2, rx: 5, fill: 'var(--dsw-alias-bg-layer-1)', stroke: node.color, strokeWidth: isHovered ? 3 : 2 })
                  : h('circle', { r: radius, fill: isSelected ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-bg-layer-1)', stroke: node.color, strokeWidth: isSelected ? 3 : 2 })
            return h('g', common,
              isSelected ? h('circle', { r: radius + 7, fill: 'none', stroke: 'var(--dsw-alias-brand-primary)', strokeWidth: 1.2, opacity: 0.55 }) : null,
              shape,
              node.kind === 'group' ? h('text', { y: -2, textAnchor: 'middle', className: 'dsh-us-graph-count' }, node.count) : null,
              node.kind === 'group' ? h('text', { y: 14, textAnchor: 'middle', className: 'dsh-us-graph-sub' }, `${node.components} ${t('components')}`) : null,
              node.kind === 'object' ? h('circle', { cx: -radius * 0.55, cy: -radius * 0.55, r: 3, fill: node.color }) : null,
              nodeLabelVisible(node) ? h('text', { y: radius + 15, textAnchor: 'middle', className: 'dsh-us-graph-label' }, node.label) : null,
              node.kind === 'object' ? h('title', null, `${node.label} · ${node.object?.path || ''}${node.object?.primaryScriptLabel ? ` · ${node.object.primaryScriptLabel}` : ''}`) : null)
          }))))
      }

      const renderInspector = (floating = false) => {
        if (!selectedNode) {
          return h('aside', { className: `dsh-us-container-inspector is-empty${floating ? ' is-overlay' : ''}` },
            h(Icon, { name: 'network', size: 20 }),
            h('p', null, t('containerSelectHint')))
        }
        const outgoing = model.edges.filter(edge => edge.source === selectedNode.id)
        const incoming = model.edges.filter(edge => edge.target === selectedNode.id)
        const referenceRows = (edges, reverseRows) => edges.length === 0
          ? h('div', { className: 'dsh-us-container-empty-row' }, t('containerNoRefs'))
          : edges.map(edge => {
            const target = reverseRows ? model.nodes.find(node => node.id === edge.source) : model.nodes.find(node => node.id === edge.target)
            return h('div', { className: 'dsh-us-container-ref', key: `${reverseRows ? 'in' : 'out'}-${edge.id}` },
              h('span', { className: 'dsh-us-container-ref-name' }, edge.properties?.[0]?.property || t('reference')),
              h('span', { className: 'dsh-us-container-ref-target' }, target?.path || target?.name || edge.target, edge.count > 1 ? ` ×${edge.count}` : ''))
          })
        return h('aside', { className: `dsh-us-container-inspector${floating ? ' is-overlay' : ''}` },
          h('div', { className: 'dsh-us-container-inspector-head' },
            h('div', null,
              h('h2', null, selectedNode.name),
              h('div', { className: 'dsh-us-container-path', title: selectedNode.path }, selectedNode.path)),
            h('button', { type: 'button', className: 'dsh-us-icon-btn', title: t('close'), 'aria-label': t('close'), onClick: () => { if (floating) setInspectorOpen(false); else setSelectedId(null) } }, h(Icon, { name: 'close', size: 15 }))),
          h('div', { className: 'dsh-us-container-chips' },
            h(Tag, null, `${selectedNode.componentCount} ${t('components')}`),
            h(Tag, null, `${selectedNode.outDegree} ${t('references')}`),
            h(Tag, null, `${selectedNode.scriptGuids.length} ${t('scripts')}`)),
          h(Button, { variant: 'primary', size: 'small', icon: 'network', onClick: () => openFocus(selectedNode.id) }, t('containerOpenGraph')),
          h('div', { className: 'dsh-us-container-section' },
            h('h3', null, t('components')),
            selectedNode.components.length === 0
              ? h('div', { className: 'dsh-us-container-empty-row' }, t('containerNoComponents'))
              : selectedNode.components.map((component, index) => h('div', { className: 'dsh-us-container-component', key: `${component.globalId || component.type}-${index}` },
                h('span', { className: 'dsh-us-container-component-name' }, component.type || t('unknown')),
                component.scriptGuid ? h('code', null, component.scriptGuid.slice(0, 10)) : null))),
          h('div', { className: 'dsh-us-container-section' },
            h('h3', null, t('containerOutgoing')),
            referenceRows(outgoing, false)),
          h('div', { className: 'dsh-us-container-section' },
            h('h3', null, t('containerIncoming')),
            referenceRows(incoming, true)),
          selectedNode.scriptGuids.length > 0 ? h('div', { className: 'dsh-us-container-section' },
            h('h3', null, t('scripts')),
            selectedNode.scriptGuids.map(guid => {
              const usage = model.scriptUsage.find(item => item.guid === guid)
              return h('div', { className: 'dsh-us-container-script', key: guid },
                h('span', null, usage?.label || guid.slice(0, 12)),
                h('code', null, guid.slice(0, 12)))
            })) : null)
      }

      const renderTop = () => h('div', { className: 'dsh-us-container-float-header' },
        h('div', { className: 'dsh-us-container-float-heading' },
          h('h1', { className: 'dsh-us-title' }, t('containerTitle')),
          h('div', { className: 'dsh-us-sub' },
            current ? `${current.sceneName || current.scenePath || t('unknown')} · ${formatDate(current.updatedAt || current.createdAt)}` : t('containerNoCurrent'))),
        detail ? h('div', { className: 'dsh-us-container-top-stats' }, renderStats()) : null,
        h('div', { className: 'dsh-us-container-float-actions' },
          onBack ? h(Button, { variant: 'quiet', icon: 'back', onClick: onBack }, t('containerBackToTimeline')) : null,
          h(Button, { icon: 'refresh', onClick: refresh, loading: checking }, t('refresh')),
          h('span', { className: `dsh-us-status${online ? '' : ' is-offline'}` },
            h('span', { className: 'dsh-us-dot' }), online ? t('connected') : t('offline'))))

      const renderState = (content) => h('div', { className: 'dsh-us-container-stage is-state' },
        h('div', { className: 'dsh-us-container-state-layer' }, content),
        h('div', { className: 'dsh-us-container-float-layer' }, renderTop()))

      const renderBody = () => {
        if (checking && !status) {
          return renderState(h('div', { className: 'dsh-us-container-loading' }, h('span', { className: 'dsh-us-spin' }, h(Icon, { name: 'refresh', size: 16 })), t('containerLoading')))
        }
        if (!online) {
          return renderState(h('section', { className: 'dsh-us-container-offline' },
            h('div', { className: 'dsh-us-container-offline-icon' }, h(Icon, { name: 'network', size: 24 })),
            h('h2', null, t('offlineTitle')),
            h('p', null, t('offlineBody')),
            h('div', { className: 'dsh-us-container-actions' },
              h(Button, { variant: 'primary', icon: 'refresh', onClick: refresh, loading: checking }, t('retry'))),
            error ? h('details', { className: 'dsh-us-diag-details' }, h('summary', null, t('diagnostics')), h('p', null, error)) : null))
        }
        if (!current) {
          return renderState(h(EmptyState, {
            icon: 'archive',
            title: t('containerNoCurrent'),
            body: t('containerNoCurrentBody'),
            action: h('div', { className: 'dsh-us-container-actions' },
              h(Button, { variant: 'primary', icon: 'save', onClick: saveCurrent, loading: checking }, t('saveCurrent')),
              h(Button, { icon: 'refresh', onClick: refresh }, t('containerRefresh'))),
          }))
        }
        if (checking && !detail) {
          return renderState(h('div', { className: 'dsh-us-container-loading' }, h('span', { className: 'dsh-us-spin' }, h(Icon, { name: 'refresh', size: 16 })), t('containerLoading')))
        }
        if (!detail) {
          return renderState(h(EmptyState, { icon: 'warning', title: t('errorTitle'), body: error || t('offlineHint'), action: h(Button, { icon: 'refresh', onClick: refresh }, t('retry')) }))
        }
        return h('div', { className: 'dsh-us-container-stage' },
          h('div', { className: 'dsh-us-container-float-layer' },
            renderTop(),
            h('div', { className: 'dsh-us-container-float-search' }, renderToolbar()),
            inspectorOpen && selectedNode ? renderInspector(true) : null),
          h('div', { className: 'dsh-us-container-graph-layer' }, renderGraph()))
      }

      return h('div', { className: 'dsh-us-page dsh-us-container-page dsh-us-container-graphpage' },
        h('style', null, STYLE),
        renderBody())
    }

    function PanelIcon({ size }) {
      return h(Icon, { name: 'cube', size: size || 18 })
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'unity-snapshot: locale')
        const t = ctx.locale.bind(NS)
        const Page = (props) => h(UnitySnapshotPage, { ...props, t })
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, Page))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 10,
          label: () => t('panel'),
          locale: NS,
        }, PanelIcon))
      },
    }
  },
})
