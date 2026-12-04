window.__ModuleLoader__.load({
  id: 'dsh-unity-snapshot',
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
      saveCurrent: '保存当前',
      archiveCurrent: '存档当前',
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
      currentEmptyBody: '先在 Unity 中调好参数，然后点击「保存当前」。',
      archives: '参数存档',
      archiveEmpty: '还没有存档',
      archiveEmptyBody: '点击「存档当前」把当前调好的参数保存为一个可回滚的版本。',
      saveTitle: '保存当前参数',
      saveName: '存档名称',
      saveNote: '备注',
      saveSelection: '仅保存当前选中的对象',
      saveHint: '会写入 DSH_Snapshots/current.json。每次应用前还会自动备份。',
      archiveTitle: '存档当前参数',
      archiveAction: '创建存档',
      nameRequired: '请填写存档名称。',
      applyTitle: '一键应用参数',
      applyBody: '将用这个快照覆盖当前场景中的参数与对象引用。',
      applyBackup: '应用前自动备份当前状态到 DSH_Snapshots/backups。',
      applySaveScene: '应用后保存场景 / 预制体',
      sceneMismatch: '快照场景与当前场景不同：{snapshot} → {current}。只会应用仍能按 GlobalObjectId 或层级路径找到的对象。',
      applyAction: '应用并覆盖',
      applying: '正在应用…',
      applyDone: '已应用 {objects} 个对象、{components} 个组件、{props} 个属性',
      applyDonePartial: '应用完成，但有未恢复项',
      applyWarnings: '{count} 条警告',
      applySaved: '场景 / 预制体已保存。',
      unresolved: '未解析引用',
      missingSummary: '缺失对象 {objects} 个，缺失组件 {components} 个，缺失属性 {properties} 个',
      prefabMismatch: '当前编辑模式与快照不匹配：请在快照对应的场景或预制体编辑模式中应用。',
      updateTitle: '更新存档',
      updateBody: '用当前场景状态覆盖这个存档？当前参数会重新抓取，存档 id 保持不变。',
      updateAction: '覆盖存档',
      deleteTitle: '删除存档',
      deleteBody: '存档会移到 DSH_Snapshots/trash，可在工程中手动恢复。',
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
      updateHint: '用当前场景覆盖此存档',
      bridgeOnline: '桥接在线',
      bridgeVersion: '桥接版本',
      snapshotCount: '存档数量',
      noCurrent: '尚未保存',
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
      saveCurrent: 'Save current',
      archiveCurrent: 'Archive current',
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
      currentEmptyBody: 'Tune the scene in Unity, then select Save current.',
      archives: 'Archived parameters',
      archiveEmpty: 'No archives yet',
      archiveEmptyBody: 'Select Archive current to keep the tuned parameters as a restorable version.',
      saveTitle: 'Save current parameters',
      saveName: 'Archive name',
      saveNote: 'Note',
      saveSelection: 'Only selected scene objects',
      saveHint: 'Writes DSH_Snapshots/current.json. Every apply is backed up first.',
      archiveTitle: 'Archive current parameters',
      archiveAction: 'Create archive',
      nameRequired: 'Enter an archive name.',
      applyTitle: 'Apply parameters',
      applyBody: 'This snapshot will overwrite parameters and object references in the current scene.',
      applyBackup: 'The current state is backed up to DSH_Snapshots/backups before applying.',
      applySaveScene: 'Save the scene / prefab after applying',
      sceneMismatch: 'The snapshot scene differs from the current scene: {snapshot} → {current}. Only objects found by GlobalObjectId or hierarchy path are applied.',
      applyAction: 'Apply and overwrite',
      applying: 'Applying…',
      applyDone: 'Applied {objects} objects, {components} components, and {props} properties',
      applyDonePartial: 'Applied with unresolved items',
      applyWarnings: '{count} warnings',
      applySaved: 'The scene / prefab was saved.',
      unresolved: 'Unresolved refs',
      missingSummary: 'Missing {objects} objects, {components} components, {properties} properties',
      prefabMismatch: 'The current editor mode does not match the snapshot. Apply it in the scene or prefab mode it was captured from.',
      updateTitle: 'Update archive',
      updateBody: 'Overwrite this archive with the current scene? The archive id stays the same.',
      updateAction: 'Overwrite archive',
      deleteTitle: 'Delete archive',
      deleteBody: 'The archive moves to DSH_Snapshots/trash and can be restored from the project.',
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
      updateHint: 'Overwrite this archive with the current scene',
      bridgeOnline: 'Bridge online',
      bridgeVersion: 'Bridge version',
      snapshotCount: 'Archives',
      noCurrent: 'Not saved yet',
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
@media (max-width:820px){
  .dsh-us-page{padding:calc(var(--dsh-frame-top-clearance,0px) + 18px) 18px 56px}
  .dsh-us-hero{flex-direction:column;gap:18px;padding:20px}
  .dsh-us-hero-actions{flex-direction:row;align-items:center;justify-content:flex-start;min-width:0;flex-wrap:wrap}
  .dsh-us-offline-grid{grid-template-columns:1fr}
  .dsh-us-steps{grid-template-columns:1fr}
  .dsh-us-snap{flex-wrap:wrap}
  .dsh-us-snap-actions{width:100%;justify-content:flex-end;border-top:1px solid var(--dsw-alias-border-l1);padding-top:9px;margin-top:1px}
  .dsh-us-detail-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:560px){
  .dsh-us-header{flex-direction:column;gap:12px}
  .dsh-us-header-tools{width:100%;justify-content:flex-end}
  .dsh-us-title{font-size:22px}
  .dsh-us-hero h2{font-size:19px}
  .dsh-us-current-top{flex-direction:column}
  .dsh-us-current-actions{justify-content:flex-start}
  .dsh-us-modal-foot{flex-wrap:wrap}
  .dsh-us-modal-foot .dsh-us-hint{flex-basis:100%;margin:0 0 4px}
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
    function SnapshotRow({ snapshot, t, busy, onApply, onInspect, onUpdate, onExport, onDelete }) {
      const note = snapshot.note ? snapshot.note : t('noNote')
      return h('div', { className: 'dsh-us-snap' },
        h('div', { className: 'dsh-us-snap-icon' }, h(Icon, { name: 'archive', size: 17 })),
        h('div', { className: 'dsh-us-snap-main' },
          h('div', { className: 'dsh-us-snap-title' },
            h('span', null, snapshot.name || snapshot.id),
            snapshot.selectionOnly ? h(Tag, null, t('selectionOnly')) : null,
            snapshot.prefabStage ? h(Tag, { tone: 'warn' }, t('prefabStage')) : null),
          h('div', { className: 'dsh-us-snap-sub' },
            h(Icon, { name: 'cube', size: 12 }),
            h('span', null, snapshot.sceneName || snapshot.scenePath || t('unknown')),
            h('span', null, '·'),
            h('span', null, formatDate(snapshot.updatedAt || snapshot.createdAt)),
            h('span', null, '·'),
            h('span', null, formatBytes(snapshot.sizeBytes))),
          h('div', { className: 'dsh-us-snap-note' }, note),
          h('div', { className: 'dsh-us-snap-stats' },
            h('span', null, h('b', null, snapshot.objectCount ?? 0), ' ', t('objects')),
            h('span', null, h('b', null, snapshot.componentCount ?? 0), ' ', t('components')),
            h('span', null, h('b', null, snapshot.referenceCount ?? 0), ' ', t('references')),
            h('span', null, h('b', null, snapshot.scriptCount ?? 0), ' ', t('scripts')))),
        h('div', { className: 'dsh-us-snap-actions' },
          h(Button, { variant: 'primary', size: 'small', icon: 'play', onClick: () => onApply(snapshot), disabled: busy }, t('apply')),
          h(IconButton, { icon: 'eye', label: t('inspectHint'), onClick: () => onInspect(snapshot), disabled: busy }),
          h(IconButton, { icon: 'update', label: t('updateHint'), onClick: () => onUpdate(snapshot), disabled: busy }),
          h(IconButton, { icon: 'download', label: t('exportHint'), onClick: () => onExport(snapshot), disabled: busy }),
          h(IconButton, { icon: 'trash', label: t('deleteHint'), onClick: () => onDelete(snapshot), disabled: busy, danger: true })))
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

      const online = status?.online === true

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

      const saveCurrent = useCallback(() => run('save', async () => {
        await api(bridge, '/api/snapshots', {
          method: 'POST',
          body: { archive: false },
          timeout: 60000,
        })
        setToast({ kind: 'ok', text: t('toastSaved') })
        await refresh(false)
      }), [bridge, refresh, run, t])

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
        run('apply', async () => {
          const result = await api(bridge, `/api/snapshots/${encodeURIComponent(current.snapshot.id)}/apply`, {
            method: 'POST',
            body: { saveScene: current.saveScene !== false },
            timeout: 120000,
          })
          setModal(null)
          setReport({ ...result.report, snapshot: current.snapshot, saved: current.saveScene !== false })
          await refresh(false)
        })
      }, [bridge, modal, refresh, run])

      const openUpdate = useCallback((snapshot) => {
        setModal({ type: 'update', snapshot, error: '' })
      }, [])

      const confirmUpdate = useCallback(() => {
        const current = modal
        if (!current || current.type !== 'update') return
        run('update', async () => {
          await api(bridge, `/api/snapshots/${encodeURIComponent(current.snapshot.id)}/update`, {
            method: 'POST',
            body: {},
            timeout: 60000,
          })
          setModal(null)
          setToast({ kind: 'ok', text: t('toastUpdated') })
          await refresh(false)
        })
      }, [bridge, modal, refresh, run, t])

      const openDelete = useCallback((snapshot) => {
        setModal({ type: 'delete', snapshot, error: '' })
      }, [])

      const confirmDelete = useCallback(() => {
        const current = modal
        if (!current || current.type !== 'delete') return
        run('delete', async () => {
          await api(bridge, `/api/snapshots/${encodeURIComponent(current.snapshot.id)}`, { method: 'DELETE' })
          setModal(null)
          setToast({ kind: 'ok', text: t('toastDeleted') })
          await refresh(false)
        })
      }, [bridge, modal, refresh, run, t])

      const openDetail = useCallback((snapshot) => {
        setModal({ type: 'detail', snapshot })
        setDetail(null)
        setDetailError(null)
        setDetailQuery('')
        setDetailLoading(true)
        api(bridge, `/api/snapshots/${encodeURIComponent(snapshot.id)}`, { timeout: 30000 })
          .then(result => setDetail(result.snapshot))
          .catch(error => {
            setDetailError(messageOf(error))
            setToast({ kind: 'error', text: messageOf(error) })
          })
          .finally(() => setDetailLoading(false))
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
          h(IconButton, { icon: 'settings', label: t('settings'), onClick: () => { setSettingsUrl(bridge); setModal({ type: 'settings' }) } })))

      const renderFlow = () => {
        const activeIndex = online ? 1 : 0
        return h('div', { className: 'dsh-us-flow-strip' },
          [t('flow1'), t('flow2'), t('flow3')].flatMap((label, index) => {
            const nodes = [h('div', {
              className: `dsh-us-flow-step${index === activeIndex ? ' is-active' : ''}`,
              key: `step-${index}`,
            },
            h('span', { className: 'dsh-us-flow-num' }, String(index + 1)),
            h('span', { className: 'dsh-us-flow-label' }, label))]
            if (index < 2) {
              nodes.push(h('span', { className: 'dsh-us-flow-sep', key: `sep-${index}` }, h(Icon, { name: 'chevron', size: 11 })))
            }
            return nodes
          }))
      }

      const renderOffline = () => {
        const row = (label, value, mono) => h('div', { className: 'dsh-us-diag-row', key: label },
          h('span', null, label),
          h('b', { className: mono ? 'is-mono' : '' }, value))
        return h('section', { className: 'dsh-us-offline' },
          h('div', { className: 'dsh-us-offline-head' },
            h('div', { className: 'dsh-us-offline-icon' }, h(Icon, { name: 'link', size: 22 })),
            h('div', null,
              h('h2', null, t('offlineTitle')),
              h('p', null, t('offlineBody')))),
          h('div', { className: 'dsh-us-offline-grid' },
            h('div', { className: 'dsh-us-steps' },
              h('div', { className: 'dsh-us-step' }, h('span', { className: 'dsh-us-step-num' }, '1'), h('p', null, t('step1'))),
              h('div', { className: 'dsh-us-step' }, h('span', { className: 'dsh-us-step-num' }, '2'), h('p', null, t('step2'))),
              h('div', { className: 'dsh-us-step' }, h('span', { className: 'dsh-us-step-num' }, '3'), h('p', null, t('step3')))),
            h('aside', { className: 'dsh-us-diag' },
              h('div', { className: 'dsh-us-diag-title' }, h(Icon, { name: 'link', size: 13 }), t('diagnostics')),
              row(t('transport'), bridgeLabel(bridge)),
              row(t('pageOrigin'), pageOrigin, true),
              row(t('unity'), DIRECT_BRIDGE, true),
              h('div', { style: { marginTop: '10px' } },
                h(Button, { size: 'small', icon: 'copy', onClick: copyDiagnostics }, t('copyDiagnostics'))))),
          h('div', { className: 'dsh-us-offline-foot' },
            h(Button, { variant: 'primary', icon: 'refresh', onClick: () => refresh(true), loading: checking }, t('retry')),
            h(Button, { icon: 'settings', onClick: () => { setSettingsUrl(bridge); setModal({ type: 'settings' }) } }, t('settings'))),
          status?.error ? h('div', { className: 'dsh-us-offline-error' }, status.error) : null)
      }

      const renderHero = () => h('section', { className: 'dsh-us-hero' },
        h('div', { className: 'dsh-us-hero-main' },
          h('div', { className: 'dsh-us-hero-kicker' }, h(Icon, { name: 'folder', size: 13 }), h('span', null, t('onlineTitle'))),
          h('h2', null, status?.projectName || t('unknown')),
          h('div', { className: 'dsh-us-path', title: status?.projectPath || '' }, status?.projectPath || '—'),
          h('div', { className: 'dsh-us-scene' },
            h('span', { className: 'dsh-us-chip is-brand' }, h(Icon, { name: 'cube', size: 12 }), status?.scene?.name || t('unknown')),
            status?.scene?.isDirty ? h('span', { className: 'dsh-us-chip is-warn' }, t('dirty')) : null,
            status?.scene?.isPrefabStage ? h('span', { className: 'dsh-us-chip' }, t('prefabStage')) : null,
            h('span', { className: 'dsh-us-chip' }, /^https?:/i.test(bridge) ? t('modeDirect') : t('modeProxy')),
            h('span', { className: 'dsh-us-chip' }, `Unity ${status?.unityVersion || t('unknown')}`),
            h('button', { type: 'button', className: 'dsh-us-icon-btn', title: t('copyPath'), 'aria-label': t('copyPath'), onClick: copyPath }, h(Icon, { name: 'copy', size: 13 }))),
          h('div', { className: 'dsh-us-hero-stats' },
            h(Stat, { value: status?.snapshotCount ?? snapshots.length, label: t('snapshots') }),
            h(Stat, { value: current?.objectCount ?? 0, label: t('objects') }),
            h(Stat, { value: current?.referenceCount ?? 0, label: t('references') }),
            h(Stat, { value: current?.scriptCount ?? 0, label: t('scripts') }))),
        h('div', { className: 'dsh-us-hero-actions' },
          h(Button, { variant: 'primary', icon: 'save', onClick: saveCurrent, loading: busy === 'save', disabled: !online || Boolean(busy) }, t('saveCurrent')),
          h(Button, { icon: 'archive', onClick: openArchive, disabled: !online || Boolean(busy) }, t('archiveCurrent'))))

      const renderCurrent = () => h('section', { className: 'dsh-us-section' },
        h('div', { className: 'dsh-us-section-head' },
          h('h2', { className: 'dsh-us-section-title' }, h(Icon, { name: 'save', size: 16 }), t('currentTitle')),
          current ? h('span', { className: 'dsh-us-hint' }, t('savedAt'), ' ', formatDate(current.updatedAt || current.createdAt)) : null),
        current
          ? h('div', { className: 'dsh-us-card dsh-us-current' },
            h('div', { className: 'dsh-us-current-top' },
              h('div', null,
                h('div', { className: 'dsh-us-current-name' },
                  h('span', null, current.name || t('currentBadge')),
                  h(Tag, { tone: 'brand' }, t('currentBadge')),
                  current.selectionOnly ? h(Tag, null, t('selectionOnly')) : null),
                h('div', { className: 'dsh-us-current-meta' }, `${t('scene')}: ${current.sceneName || current.scenePath || t('unknown')} · ${formatDate(current.updatedAt || current.createdAt)}`),
                h('div', { className: 'dsh-us-snap-stats' },
                  h('span', null, h('b', null, current.objectCount ?? 0), ' ', t('objects')),
                  h('span', null, h('b', null, current.componentCount ?? 0), ' ', t('components')),
                  h('span', null, h('b', null, current.referenceCount ?? 0), ' ', t('references')),
                  h('span', null, h('b', null, current.scriptCount ?? 0), ' ', t('scripts')))),
              h('div', { className: 'dsh-us-current-actions' },
                h(Button, { variant: 'primary', icon: 'play', onClick: () => openApply(current), disabled: Boolean(busy) }, t('apply')),
                h(Button, { icon: 'eye', onClick: () => openDetail(current), disabled: Boolean(busy) }, t('inspect')),
                h(Button, { icon: 'archive', onClick: openArchive, disabled: Boolean(busy) }, t('archiveCurrent')))))
          : h(EmptyState, {
            icon: 'save',
            title: t('currentEmpty'),
            body: t('currentEmptyBody'),
            action: h(Button, { variant: 'primary', icon: 'save', onClick: saveCurrent, disabled: !online || Boolean(busy), loading: busy === 'save' }, t('saveCurrent')),
          }))

      const renderArchives = () => h('section', { className: 'dsh-us-section' },
        h('div', { className: 'dsh-us-section-head' },
          h('h2', { className: 'dsh-us-section-title' }, h(Icon, { name: 'archive', size: 16 }), t('archives'), h('span', { className: 'dsh-us-count' }, snapshots.length)),
          h('div', { className: 'dsh-us-toolbar' },
            h('div', { className: 'dsh-us-search' },
              h(Icon, { name: 'search', size: 14 }),
              h('input', {
                value: query,
                onChange: event => setQuery(event.target.value),
                placeholder: t('searchArchives'),
                'aria-label': t('searchArchives'),
              })))),
        list.length === 0
          ? h(EmptyState, {
            icon: 'archive',
            title: snapshots.length === 0 ? t('archiveEmpty') : t('noMatches'),
            body: snapshots.length === 0 ? t('archiveEmptyBody') : t('searchHint'),
            action: snapshots.length === 0 ? h(Button, { variant: 'primary', icon: 'archive', onClick: openArchive, disabled: !online || Boolean(busy) }, t('archiveCurrent')) : null,
          })
          : h('div', { className: 'dsh-us-list' }, list.map(snapshot => h(SnapshotRow, {
            key: snapshot.id,
            snapshot,
            t,
            busy: Boolean(busy),
            onApply: openApply,
            onInspect: openDetail,
            onUpdate: openUpdate,
            onExport: exportSnapshot,
            onDelete: openDelete,
          }))))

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

        const scriptsNode = detail && Array.isArray(detail.scripts) && detail.scripts.length > 0
          ? h('details', { className: 'dsh-us-scripts' },
            h('summary', null, `${t('scriptsTitle')} (${detail.scripts.length})`),
            detail.scripts.slice(0, 60).map(script => h('div', { className: 'dsh-us-script-row', key: script.guid },
              h('span', null, script.className || script.path || script.guid),
              h('code', null, script.guid || ''))))
          : null

        const warningsNode = detail && Array.isArray(detail.warnings) && detail.warnings.length > 0
          ? h('details', { className: 'dsh-us-scripts' },
            h('summary', null, `${t('warningsTitle')} (${detail.warnings.length})`),
            detail.warnings.slice(0, 40).map((warning, index) => h('div', { className: 'dsh-us-script-row', key: index }, h('span', null, warning))))
          : null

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
              h('div', { className: 'dsh-us-detail-stats' },
                h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.objectCount ?? 0), h('span', null, t('objects'))),
                h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.componentCount ?? 0), h('span', null, t('components'))),
                h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.referenceCount ?? 0), h('span', null, t('references'))),
                h('div', { className: 'dsh-us-detail-stat' }, h('b', null, detail.scriptCount ?? 0), h('span', null, t('scripts')))),
              scriptsNode,
              warningsNode,
              h('div', { className: 'dsh-us-search', style: { marginBottom: '12px', maxWidth: '360px' } },
                h(Icon, { name: 'search', size: 14 }),
                h('input', {
                  value: detailQuery,
                  onChange: event => setDetailQuery(event.target.value),
                  placeholder: t('searchObjects'),
                  'aria-label': t('searchObjects'),
                })),
              objectsNode)
            : h(EmptyState, { icon: 'warning', title: t('errorTitle'), body: t('offlineHint') })

        return h(Modal, {
          title: t('detailTitle'),
          subtitle: snapshot ? `${snapshot.name || snapshot.id} · ${formatDate(snapshot.updatedAt || snapshot.createdAt)}` : undefined,
          onClose: () => setModal(null),
          closeLabel: t('close'),
          wide: true,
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
        return h(Modal, {
          title: hasProblems ? t('applyDonePartial') : t('toastApplied'),
          subtitle: `${report.snapshot?.name || ''}${warnings.length > 0 ? ` · ${fmt(t('applyWarnings'), { count: warnings.length })}` : ''}`,
          onClose: () => setReport(null),
          closeLabel: t('close'),
          footer: h(Button, { variant: 'primary', onClick: () => setReport(null) }, t('close')),
        },
        h('div', { className: 'dsh-us-detail-stats' },
          h('div', { className: 'dsh-us-detail-stat' }, h('b', null, report.appliedObjects ?? 0), h('span', null, t('objects'))),
          h('div', { className: 'dsh-us-detail-stat' }, h('b', null, report.appliedComponents ?? 0), h('span', null, t('components'))),
          h('div', { className: 'dsh-us-detail-stat' }, h('b', null, report.appliedProperties ?? 0), h('span', null, t('property'))),
          h('div', { className: 'dsh-us-detail-stat' }, h('b', null, unresolvedReferences), h('span', null, t('unresolved')))),
        h('div', { className: 'dsh-us-warnbox' },
          h(Icon, { name: 'shield', size: 16 }),
          h('span', null, report.saved ? t('applySaved') : t('applyBackup'))),
        (missingObjects + missingComponents + missingProperties) > 0
          ? h('div', { className: 'dsh-us-hint', style: { marginBottom: '12px' } },
            fmt(t('missingSummary'), { objects: missingObjects, components: missingComponents, properties: missingProperties }))
          : null,
        warnings.length > 0
          ? h('details', { className: 'dsh-us-scripts' },
            h('summary', null, `${t('warningsTitle')} (${warnings.length})`),
            warnings.slice(0, 30).map((warning, index) => h('div', { className: 'dsh-us-script-row', key: index }, h('span', null, warning))))
          : null)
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

      return h('div', { className: 'dsh-us-page' },
        h('style', null, STYLE),
        h('div', { className: 'dsh-us-shell' },
          renderHeader(),
          renderFlow(),
          online ? renderHero() : renderOffline(),
          online ? renderCurrent() : null,
          online ? renderArchives() : null),
        renderModal(),
        renderReport(),
        toast ? h('div', { className: `dsh-us-toast${toast.kind === 'error' ? ' is-error' : ''}`, role: 'status' },
          h(Icon, { name: toast.kind === 'error' ? 'warning' : 'check', size: 15 }),
          h('span', null, toast.text)) : null)
    }

    /**
     * Sidebar icon for the panel entry.
     * @param {{size?: number}} props - requested icon edge.
     * @returns {any} icon element.
     */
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
