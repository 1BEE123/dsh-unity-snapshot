/**
 * Host half of the Unity snapshot bundle.
 *
 * The browser panel talks to the same local Unity Editor bridge directly. This
 * half exposes the bridge as an agent tool, so the agent and the panel perform
 * the same save / archive / apply / update / delete operations.
 */

const DEFAULT_BRIDGE = 'http://127.0.0.1:17777'
const PROXY_PATH = '/dsh-unity-snapshot'
const TOOL_NAME = 'unity_snapshot'

/** Services required by the agent tool and the same-origin browser proxy. */
export const inject = ['tools', 'webServer']

/**
 * Address of the Unity Editor bridge.
 * @returns {string} base URL without a trailing slash.
 */
function bridgeBase() {
  return (process.env.DSH_UNITY_BRIDGE || DEFAULT_BRIDGE).replace(/\/+$/, '')
}

/**
 * Call one bridge endpoint and decode its JSON envelope.
 * @param {string} path - endpoint path beginning with `/api/`.
 * @param {{method?: string, body?: unknown, timeout?: number}} [options] - request options.
 * @param {AbortSignal} [outerSignal] - caller cancellation.
 * @returns {Promise<any>} decoded response body.
 */
async function callBridge(path, options = {}, outerSignal) {
  const base = bridgeBase()
  const controller = new AbortController()
  const timeoutMs = options.timeout ?? 20000
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const forwardAbort = () => controller.abort()
  if (outerSignal !== undefined) {
    if (outerSignal.aborted) controller.abort()
    else outerSignal.addEventListener('abort', forwardAbort, { once: true })
  }
  try {
    const response = await fetch(`${base}${path}`, {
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
      throw new Error(`Unity 桥接返回了无法解析的内容（HTTP ${response.status}）：${text.slice(0, 300)}`)
    }
    if (!response.ok || data.ok === false) {
      throw new Error(data.error || `Unity 桥接请求失败（HTTP ${response.status}）`)
    }
    return data
  } catch (error) {
    if (controller.signal.aborted && !(outerSignal?.aborted ?? false)) {
      throw new Error(`连接 Unity 桥接超时：${base}。请确认 Unity 编辑器已打开，且菜单 Tools > DSH 快照 中的桥接正在运行。`)
    }
    const code = error?.cause?.code
    if (code === 'ECONNREFUSED' || code === 'EHOSTUNREACH' || code === 'ENETUNREACH'
      || code === 'ENOTFOUND' || code === 'EAI_AGAIN') {
      throw new Error(`无法连接 Unity 桥接 ${base}。请先在 Unity 中安装 unity/Packages/com.dsh.unity-snapshot，并保持编辑器打开。`)
    }
    throw error
  } finally {
    clearTimeout(timer)
    if (outerSignal !== undefined) outerSignal.removeEventListener('abort', forwardAbort)
  }
}

/**
 * Summarize a snapshot record without dumping its full property payload.
 * @param {any} snapshot - snapshot envelope from the bridge.
 * @returns {string} one human-readable line.
 */
function snapshotLine(snapshot) {
  if (snapshot === undefined || snapshot === null) return '（无快照）'
  const parts = [
    snapshot.name || snapshot.id || '未命名',
    `${snapshot.objectCount ?? 0} 个对象`,
    `${snapshot.componentCount ?? 0} 个组件`,
    `${snapshot.referenceCount ?? 0} 个引用`,
  ]
  if (snapshot.selectionOnly) parts.push('仅选中对象')
  return parts.join('，')
}

/**
 * Read one request body with a fixed upper bound.
 * @param {import('node:http').IncomingMessage} request - incoming browser request.
 * @returns {Promise<Buffer>} request bytes.
 */
function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    request.on('data', (chunk) => {
      size += chunk.length
      if (size > 16 * 1024 * 1024) {
        reject(new Error('请求体过大。'))
        request.destroy()
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => resolve(Buffer.concat(chunks)))
    request.on('error', reject)
  })
}

/**
 * Forward a browser request to the Unity bridge through the DSH Host. This
 * keeps the panel same-origin, so DSH Desktop's dsh-app:// renderer does not
 * need cross-origin access to the loopback bridge.
 * @param {import('node:http').IncomingMessage} request - incoming browser request.
 * @param {import('node:http').ServerResponse} response - browser response.
 * @returns {Promise<void>} resolves after the response is written.
 */
async function proxyToBridge(request, response) {
  try {
    if (request.method === 'OPTIONS') {
      response.writeHead(204, { 'cache-control': 'no-store' })
      response.end()
      return
    }

    const url = new URL(request.url || '/', 'http://dsh.local')
    if (!url.pathname.startsWith(`${PROXY_PATH}/`)) {
      response.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
      response.end(JSON.stringify({ ok: false, error: '未知的 Unity 代理路径。' }))
      return
    }

    const targetPath = url.pathname.slice(PROXY_PATH.length) + url.search
    if (!targetPath.startsWith('/api/')) {
      response.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
      response.end(JSON.stringify({ ok: false, error: '只允许代理 /api/ 接口。' }))
      return
    }

    const fetchSite = request.headers['sec-fetch-site']
    if (fetchSite !== undefined && !['same-origin', 'same-site', 'none'].includes(fetchSite)) {
      response.writeHead(403, { 'content-type': 'application/json; charset=utf-8' })
      response.end(JSON.stringify({ ok: false, error: '拒绝跨站请求。' }))
      return
    }

    const headers = {}
    if (request.headers['content-type'] !== undefined) headers['content-type'] = request.headers['content-type']
    if (request.headers.accept !== undefined) headers.accept = request.headers.accept

    const body = request.method === 'GET' || request.method === 'HEAD'
      ? undefined
      : await readRequestBody(request)
    const upstream = await fetch(`${bridgeBase()}${targetPath}`, {
      method: request.method,
      headers,
      body,
      signal: AbortSignal.timeout(120000),
    })
    const bytes = Buffer.from(await upstream.arrayBuffer())
    response.writeHead(upstream.status, {
      'content-type': upstream.headers.get('content-type') || 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'content-length': String(bytes.length),
    })
    if (request.method === 'HEAD') response.end()
    else response.end(bytes)
  } catch (error) {
    const message = error?.cause?.code === 'ECONNREFUSED'
      ? `无法连接 Unity 桥接 ${bridgeBase()}。请确认 Unity 编辑器已打开、桥接已启动。`
      : String(error?.message || error)
    if (!response.headersSent) {
      response.writeHead(502, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    }
    response.end(JSON.stringify({ ok: false, error: message }))
  }
}

/**
 * Register the Unity snapshot tool and the same-origin bridge proxy.
 * @param {import('@deepseek-ai/cordis').Context} ctx - host plugin context.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: PROXY_PATH,
    handler: proxyToBridge,
  }), 'unity-snapshot: browser proxy')
  ctx.effect(() => ctx.tools.register({
    name: TOOL_NAME,
    description: 'Manage Unity scene object parameter snapshots through the local Unity Editor bridge. '
      + 'Use save to write the currently tuned scene into the working snapshot, archive to keep a named version, '
      + 'apply to overwrite the current scene with a snapshot (a backup is written first), update to overwrite an '
      + 'existing archive with the current scene, delete to move an archive to trash, inspect to read full details, '
      + 'and status/list to discover what is available. The browser panels under the Unity snapshots and Snapshot '
      + 'container sidebar entries expose the same operations and the current snapshot graph visually. '
      + 'Requires the Unity Editor bridge package to be installed and Unity open.',
    parameters: {
      action: {
        type: 'string',
        required: true,
        enum: ['status', 'list', 'save', 'archive', 'apply', 'update', 'delete', 'inspect'],
        description: 'Operation to perform. save writes the working snapshot only; archive also keeps a named version.',
      },
      id: {
        type: 'string',
        description: 'Snapshot id for apply, update, delete, and inspect. Use "current" for the working snapshot. Omit for list/status/save/archive.',
      },
      name: {
        type: 'string',
        description: 'Archive name for archive, or the new name when updating an archive.',
      },
      note: {
        type: 'string',
        description: 'Optional note stored with a saved or archived snapshot.',
      },
      selectionOnly: {
        type: 'boolean',
        description: 'When saving or archiving, capture only selected scene objects instead of the whole scene.',
      },
      saveScene: {
        type: 'boolean',
        description: 'For apply, save the scene or prefab asset after applying. Defaults to true.',
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        required: ['ok', 'message'],
        properties: {
          ok: { type: 'boolean', description: 'Whether the operation completed.' },
          message: { type: 'string', description: 'Short human-readable result.' },
          json: { type: 'string', description: 'JSON payload truncated for inspection.' },
        },
      },
      render: (_args, value) => [{ type: 'text', text: value.json ? `${value.message}\n\n${value.json}` : value.message }],
    },
    async execute(args, exec) {
      const action = args.action
      const id = typeof args.id === 'string' ? args.id.trim() : ''
      if (['apply', 'update', 'delete', 'inspect'].includes(action) && id.length === 0) {
        throw new Error(`unity_snapshot 的 ${action} 操作需要提供 id（当前工作快照使用 "current"）。`)
      }

      let result
      let message
      switch (action) {
        case 'status': {
          result = await callBridge('/api/status', {}, exec.signal)
          message = `Unity 已连接：${result.projectName || '未知工程'} / ${result.scene?.name || '未知场景'}（${result.scene?.path || '未保存场景'}）。`
            + `当前快照：${result.current ? snapshotLine(result.current) : '尚未保存'}。`
          break
        }
        case 'list': {
          result = await callBridge('/api/snapshots', {}, exec.signal)
          const snapshots = Array.isArray(result.snapshots) ? result.snapshots : []
          message = `共 ${snapshots.length} 个存档。当前快照：${result.current ? snapshotLine(result.current) : '尚未保存'}。`
            + (snapshots.length > 0 ? `\n${snapshots.map(s => `- ${s.id}：${snapshotLine(s)}`).join('\n')}` : '')
          break
        }
        case 'save': {
          result = await callBridge('/api/snapshots', {
            method: 'POST',
            body: {
              archive: false,
              name: args.name,
              note: args.note,
              selectionOnly: args.selectionOnly === true,
            },
          }, exec.signal)
          message = `已保存当前参数：${snapshotLine(result.snapshot)}。`
          break
        }
        case 'archive': {
          result = await callBridge('/api/snapshots', {
            method: 'POST',
            body: {
              archive: true,
              name: args.name,
              note: args.note,
              selectionOnly: args.selectionOnly === true,
            },
          }, exec.signal)
          message = `已创建存档「${result.snapshot?.name || result.snapshot?.id}」：${snapshotLine(result.snapshot)}。`
          break
        }
        case 'apply': {
          result = await callBridge(`/api/snapshots/${encodeURIComponent(id)}/apply`, {
            method: 'POST',
            body: { saveScene: args.saveScene !== false },
            timeout: 120000,
          }, exec.signal)
          const report = result.report || {}
          message = `已应用「${result.snapshot?.name || id}」：恢复 ${report.appliedObjects ?? 0} 个对象、`
            + `${report.appliedComponents ?? 0} 个组件、${report.appliedProperties ?? 0} 个属性。`
            + `缺失对象 ${report.missingObjects ?? 0}，缺失组件 ${report.missingComponents ?? 0}，未解析引用 ${report.unresolvedReferences ?? 0}。`
            + (Array.isArray(report.warnings) && report.warnings.length > 0 ? `\n警告：\n- ${report.warnings.slice(0, 12).join('\n- ')}` : '')
          break
        }
        case 'update': {
          result = await callBridge(`/api/snapshots/${encodeURIComponent(id)}/update`, {
            method: 'POST',
            body: {
              name: args.name,
              note: args.note,
              selectionOnly: args.selectionOnly === true,
            },
          }, exec.signal)
          message = `已用当前场景覆盖存档「${result.snapshot?.name || id}」：${snapshotLine(result.snapshot)}。`
          break
        }
        case 'delete': {
          result = await callBridge(`/api/snapshots/${encodeURIComponent(id)}`, {
            method: 'DELETE',
          }, exec.signal)
          message = `存档 ${id} 已移到回收站。`
          break
        }
        case 'inspect': {
          result = await callBridge(`/api/snapshots/${encodeURIComponent(id)}`, {}, exec.signal)
          message = `快照「${result.snapshot?.name || id}」包含 ${result.snapshot?.objectCount ?? 0} 个对象、`
            + `${result.snapshot?.componentCount ?? 0} 个组件、${result.snapshot?.referenceCount ?? 0} 个对象引用。`
          break
        }
        default:
          throw new Error(`未知的 unity_snapshot 操作：${action}`)
      }

      const json = JSON.stringify(result, null, 2)
      return {
        ok: true,
        message,
        json: json.length > 20000 ? `${json.slice(0, 20000)}\n…（已截断，共 ${json.length} 字符）` : json,
      }
    },
  }), 'unity-snapshot: agent tool')
}
