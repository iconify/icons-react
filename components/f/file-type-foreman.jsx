import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.j9v5luskk {
  fill: var(--svg-color--f0db6b, #f0db6b);
  d: path("M159 526c1-3 1-3 4-6c30-29 44-96 32-137c-4 1-9 2-14 3c-37 7-77 7-113-7c-22-9-45-31-54-52c3-4 2-2 5-4c17-10-22-36-2-43c14 4 3 19 9 26c18 0 10-33 9-42c2-2 2-2 5-3c26-10 80-36 100-54c2-61 20-65 61-99c14 1 29 8 42 12c48 17 151 80 178 124c-2 7-2 18-1 26c1 39 1 183 18 208c-2 3 2 11 2 17c-3 3-5 4-8 6c-90 45-171 25-265 26c-4 0-5 0-8-1");
}

.ltpga9bzq {
  fill: var(--svg-color--ffc59a, #ffc59a);
  d: path("M32 260c11 7 11 51-7 47c-6-8 4-21-8-25c-15 8 16 27 6 39c-14 19-27-36-21-47c3-5 24-13 30-14");
}

.lzh3vo_dq {
  cx: 224px;
  cy: 185px;
  r: 8px;
  fill: var(--svg-color--fff, #fff);
}

.mbrj7z_1z {
  fill: var(--svg-color--ffed8d, #ffed8d);
  d: path("m8 288l27-24c9 5 90-42 102-51c2-2 3-3 5-4c2-5 1-7 1-12c3-37 20-57 48-78c5-3 13-8 12-11h157l59 133c-4 0-2 4-3 8c-2 46 2 92 3 138c0 22 2 54 8 75c1 4 5 10 2 12c4 6 6 12 7 20c-4 2-9 4-13 6c-83 44-163 21-251 24c-3 1-5 1-7 1c2-6 8-10 11-16c32-48 29-72 24-127c11-4 26-7 32-19c3-6 7-58 5-63c-9 9 0 52-12 66c-18 18-97 22-122 17c-14-3-59-15-62-29c-7-3-11-5-17-10l2-6c-15-15-14-30-18-50m404-54c-4 4-12 21-18 28c-9 10-18 15-30 22c-46 26-146 35-80-44c10-11 50-73 32-82c-3 35-20 59-41 85c-39 46-5 76 46 62c38-11 73-25 90-64c2-4 2-3 1-7");
}

.yi3w886zd {
  fill: var(--svg-color--c3ae3c, #c3ae3c);
  d: path("M149 93c15-19 31-12 52-14c9-24 47-49 68-62c79-48 215 6 210 108c-2 41-17 82-43 114c1 8 3 18-4 23c-7-5-16-24-25-34c-54-51-124-97-196-117c-11-3-57-13-62-18");
}

.z5p9hacqr {
  fill: var(--svg-color--ffdf34, #ffdf34);
  d: path("M154 93c10-14 34-9 50-12c15-29 67-66 99-74c78-18 179 32 172 122c-2 28-20 89-42 107c-1 7 2 12-1 19c-9-12-12-21-25-33c-59-55-129-101-209-119c-13-2-32-6-44-10m141-66c7 0 14 0 21-1c66-1 91 24 133 70c4-23-49-58-68-66c-20-8-68-14-86-3");
}

.zf_htg70b {
  d: path("M23 341c6-2 9 2 15 5c36 19 74 26 114 10c6-2 58-16 53 1c-7 24-95 16-114 14c-12-1-68-18-68-30m196-168c39 2 30 38-7 33c-28-3-14-32 7-33");
}
</style><g transform="translate(3.36 2.04)scale(.05267)"><path class="j9v5luskk"/><path class="mbrj7z_1z"/><path class="ltpga9bzq"/><path class="zf_htg70b"/><circle class="lzh3vo_dq"/><path class="yi3w886zd"/><path class="z5p9hacqr"/></g>`,
		"fallback": "vscode-icons:file-type-foreman",
	});
}

export default Component;
