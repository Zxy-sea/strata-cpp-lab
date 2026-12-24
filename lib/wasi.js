/*
 * tiny-wasi-host: a minimal WASI preview1 host for running a wasm32-wasi command (a C, C++ or Rust
 * program) in a browser Web Worker. It provides argv, stdin, stdout, stderr, clocks, randomness and
 * exit. Course extension: an optional, per-execution RAM directory for file exercises.
 * No host files or network are exposed. Unimplemented imports return ENOSYS.
 *
 * https://github.com/devtoolry/tiny-wasi-host (MIT). Used by https://devtoolry.com/compilers/c
 */

const ESUCCESS = 0;
const EBADF = 8;
const EINVAL = 28;
const ENOSYS = 52;
const ESPIPE = 70;

// WASI preview1 exposes a preopened directory at descriptor 3. Keep a single flat
// directory of byte arrays: a file may have several independent open cursors.
const ROOT = 3, MAX_FILES = 16, MAX_BYTES = 512 * 1024;
const DIRECTORY = 3, REGULAR_FILE = 4;
const READ = 2n, WRITE = 64n, ALL_RIGHTS = (1n << 30n) - 1n;
const EEXIST = 20, EMFILE = 33, ENOENT = 44, ENOTDIR = 54;

function ramDirectory(initial, bytes, view, iovecs) {
  const files = new Map(), handles = new Map();
  const encoder = new TextEncoder(), decoder = new TextDecoder('utf-8', {fatal:true});
  let used = 0, nextInode = 1;
  function nameOf(path) {
    const name = path.replace(/^(?:\.\/)+/, '');
    if (!name || name === '.' || name === '..' || /[\/\\\0]/.test(name) || encoder.encode(name).length > 255)
      return null;
    return name;
  }
  function resolve(ptr, length) {
    if (length < 1 || length > 512) return null;
    try { return nameOf(decoder.decode(bytes().subarray(ptr, ptr + length))); }
    catch { return null; }
  }
  function create(name, data = new Uint8Array(0)) {
    if (files.size >= MAX_FILES || used + data.length > MAX_BYTES)
      throw Error('本组文件最多 16 个，总大小不得超过 512 KB。');
    const file = { data, size: data.length, inode: nextInode++ };
    files.set(name, file);
    used += data.length;
    return file;
  }
  function resize(file, size) {
    if (used - file.size + size > MAX_BYTES)
      throw Error('文件总大小超过 512 KB，请检查写入循环。');
    if (size > file.data.length) {
      const buf = new Uint8Array(Math.min(MAX_BYTES, Math.max(128, size, file.data.length * 2)));
      buf.set(file.data.subarray(0, file.size));
      file.data = buf;
    } else if (size > file.size) file.data.fill(0, file.size, size);
    used += size - file.size;
    file.size = size;
    if (!size) file.data = new Uint8Array(0);
  }
  for (const [key, value] of Object.entries(initial)) {
    const name = nameOf(key);
    if (!name || files.has(name) || !(typeof value === 'string' || value instanceof Uint8Array))
      throw Error('请检查初始文件名和内容。');
    create(name, typeof value === 'string' ? encoder.encode(value) : value.slice());
  }
  function transfer(fd, iovs, count, nPtr, writing) {
    const h = handles.get(fd);
    if (!h || !(h.rights & (writing ? WRITE : READ))) return EBADF;
    const f = h.file;
    if (writing && (h.flags & 1)) h.pos = f.size;
    let n = 0;
    for (const [ptr, len] of iovecs(iovs, count)) {
      if (!len) continue;
      if (writing) {
        if (h.pos + len > f.size) resize(f, h.pos + len);
        f.data.set(bytes().subarray(ptr, ptr + len), h.pos);
        h.pos += len;
        n += len;
      } else {
        if (h.pos >= f.size) break;
        const available = Math.min(len, f.size - h.pos);
        bytes().set(f.data.subarray(h.pos, h.pos + available), ptr);
        h.pos += available;
        n += available;
        if (available < len) break;
      }
    }
    view().setUint32(nPtr, n, true);
    return ESUCCESS;
  }
  function stat(f, ptr) {
    bytes().fill(0, ptr, ptr + 64);
    const dv = view();
    dv.setBigUint64(ptr + 8, BigInt(f.inode), true);
    dv.setUint8(ptr + 16, REGULAR_FILE);
    dv.setBigUint64(ptr + 24, 1n, true);
    dv.setBigUint64(ptr + 32, BigInt(f.size), true);
    return ESUCCESS;
  }
  const api = {
    fd_prestat_get(fd, ptr) {
      if (fd !== ROOT) return EBADF;
      view().setUint32(ptr, 0, true);
      view().setUint32(ptr + 4, 1, true);
      return ESUCCESS;
    },
    fd_prestat_dir_name(fd, ptr, len) {
      if (fd !== ROOT || !len) return EBADF;
      bytes()[ptr] = 47; // /
      return ESUCCESS;
    },
    path_open(dir, lookup, ptr, length, oflags, rights, inheriting, flags, result) {
      if (dir !== ROOT) return EBADF;
      const name = resolve(ptr, length);
      if (!name) return EINVAL;
      if (oflags & 2) return ENOTDIR;
      if (handles.size >= 64) return EMFILE;
      let f = files.get(name);
      if (!f) {
        if (!(oflags & 1)) return ENOENT;
        f = create(name);
      } else if ((oflags & 5) === 5) return EEXIST;
      if ((oflags & 8) && (rights & WRITE)) resize(f, 0);
      let fd = ROOT + 1;
      while (handles.has(fd)) fd++;
      handles.set(fd, {file: f, flags, rights, pos: 0});
      view().setUint32(result, fd, true);
      return ESUCCESS;
    },
    fd_fdstat_get(fd, ptr) {
      const h = handles.get(fd);
      if (!h && fd !== ROOT) return EBADF;
      const dv = view();
      dv.setUint8(ptr, h ? REGULAR_FILE : DIRECTORY);
      dv.setUint16(ptr + 2, h ? h.flags : 0, true);
      dv.setBigUint64(ptr + 8, h ? h.rights : ALL_RIGHTS, true);
      dv.setBigUint64(ptr + 16, h ? 0n : ALL_RIGHTS, true);
      return ESUCCESS;
    },
    fd_filestat_get(fd, ptr) {
      const h = handles.get(fd);
      return h ? stat(h.file, ptr) : EBADF;
    },
    path_filestat_get(dir, flags, ptr, len, result) {
      if (dir !== ROOT) return EBADF;
      const f = files.get(resolve(ptr, len));
      return f ? stat(f, result) : ENOENT;
    },
    fd_close: fd => handles.delete(fd) ? ESUCCESS : EBADF,
    fd_seek(fd, offset, whence, ptr) {
      const h = handles.get(fd);
      if (!h) return EBADF;
      if (whence < 0 || whence > 2) return EINVAL;
      const pos = Number(offset) + [0, h.pos, h.file.size][whence];
      if (pos < 0 || pos > MAX_BYTES) return EINVAL;
      h.pos = pos;
      view().setBigUint64(ptr, BigInt(pos), true);
      return ESUCCESS;
    },
    fd_tell: (fd, ptr) => api.fd_seek(fd, 0n, 1, ptr),
    fd_sync: fd => handles.has(fd) ? ESUCCESS : EBADF,
    fd_datasync: fd => handles.has(fd) ? ESUCCESS : EBADF
  };
  return {
    api, transfer,
    snapshot: () => Object.fromEntries(Array.from(files, ([name, f]) => [name, f.data.slice(0, f.size)]))
  };
}

export class WasiExit extends Error {
  constructor(code) {
    super(`exit(${code})`);
    this.code = code;
  }
}

/**
 * @param {{ args: string[], stdin: Uint8Array, write: (fd: number, text: string) => void, files?: Record<string,string|Uint8Array> }} options
 */
export function createWasi({ args, stdin, write, files }) {
  let memory = null;
  let stdinOffset = 0;
  const encoder = new TextEncoder();
  const decoders = { 1: new TextDecoder(), 2: new TextDecoder() };
  const argBytes = args.map((arg) => encoder.encode(`${arg}\0`));

  const view = () => new DataView(memory.buffer);
  const bytes = () => new Uint8Array(memory.buffer);

  function iovecs(ptr, count) {
    const dv = view();
    const list = [];
    for (let i = 0; i < count; i += 1) list.push([dv.getUint32(ptr + i * 8, true), dv.getUint32(ptr + i * 8 + 4, true)]);
    return list;
  }

  function writeStrings(list, ptrs, buf) {
    const dv = view();
    let offset = buf;
    list.forEach((item, i) => {
      dv.setUint32(ptrs + i * 4, offset, true);
      bytes().set(item, offset);
      offset += item.length;
    });
    return ESUCCESS;
  }

  const ram = files && ramDirectory(files, bytes, view, iovecs);
  const wasi = {
    args_sizes_get(countPtr, sizePtr) {
      view().setUint32(countPtr, argBytes.length, true);
      view().setUint32(sizePtr, argBytes.reduce((sum, item) => sum + item.length, 0), true);
      return ESUCCESS;
    },
    args_get: (ptrs, buf) => writeStrings(argBytes, ptrs, buf),
    environ_sizes_get(countPtr, sizePtr) {
      view().setUint32(countPtr, 0, true);
      view().setUint32(sizePtr, 0, true);
      return ESUCCESS;
    },
    environ_get: () => ESUCCESS,
    fd_write(fd, iovs, count, writtenPtr) {
      if (fd >= 3 && ram) return ram.transfer(fd, iovs, count, writtenPtr, true);
      if (fd !== 1 && fd !== 2) return EBADF;
      let written = 0;
      for (const [ptr, len] of iovecs(iovs, count)) {
        write(fd, decoders[fd].decode(bytes().subarray(ptr, ptr + len), { stream: true }));
        written += len;
      }
      view().setUint32(writtenPtr, written, true);
      return ESUCCESS;
    },
    fd_read(fd, iovs, count, readPtr) {
      if (fd >= 3 && ram) return ram.transfer(fd, iovs, count, readPtr, false);
      if (fd !== 0) return EBADF;
      let read = 0;
      for (const [ptr, len] of iovecs(iovs, count)) {
        const chunk = stdin.subarray(stdinOffset, stdinOffset + len);
        bytes().set(chunk, ptr);
        stdinOffset += chunk.length;
        read += chunk.length;
        if (chunk.length < len) break;
      }
      view().setUint32(readPtr, read, true);
      return ESUCCESS;
    },
    fd_fdstat_get(fd, ptr) {
      if (fd > 2) return EBADF;
      const dv = view();
      dv.setUint8(ptr, 2); // character device
      dv.setUint16(ptr + 2, 0, true);
      dv.setBigUint64(ptr + 8, 0n, true);
      dv.setBigUint64(ptr + 16, 0n, true);
      return ESUCCESS;
    },
    fd_close: (fd) => (fd <= 2 ? ESUCCESS : EBADF),
    fd_seek: (fd) => (fd <= 2 ? ESPIPE : EBADF),
    fd_prestat_get: () => EBADF, // no preopened directories
    fd_prestat_dir_name: () => EBADF,
    clock_res_get(id, ptr) {
      view().setBigUint64(ptr, 1000n, true);
      return ESUCCESS;
    },
    clock_time_get(id, precision, ptr) {
      const ns = id === 0 ? BigInt(Date.now()) * 1_000_000n : BigInt(Math.round(performance.now() * 1e6));
      if (id > 3) return EINVAL;
      view().setBigUint64(ptr, ns, true);
      return ESUCCESS;
    },
    random_get(ptr, len) {
      for (let offset = 0; offset < len; offset += 65536) {
        crypto.getRandomValues(bytes().subarray(ptr + offset, ptr + Math.min(len, offset + 65536)));
      }
      return ESUCCESS;
    },
    sched_yield: () => ESUCCESS,
    proc_exit(code) {
      throw new WasiExit(code);
    },
  };

  if (ram) {
    for (const [name, fn] of Object.entries(ram.api)) {
      const fallback = wasi[name];
      wasi[name] = name.startsWith('fd_') && fallback
        ? (fd, ...rest) => fd < 3 ? fallback(fd, ...rest) : fn(fd, ...rest)
        : fn;
    }
  }
  const imports = {
    wasi_snapshot_preview1: new Proxy(wasi, { get: (target, name) => target[name] ?? (() => ENOSYS) }),
  };

  function start(instance) {
    memory = instance.exports.memory;
    try {
      instance.exports._start();
      return 0;
    } catch (error) {
      if (error instanceof WasiExit) return error.code;
      throw error;
    } finally {
      for (const fd of [1, 2]) {
        const rest = decoders[fd].decode();
        if (rest) write(fd, rest);
      }
    }
  }

  return { imports, start, snapshot: ram?.snapshot };
}
