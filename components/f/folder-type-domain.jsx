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
		"content": `<style>.bizw7wbdi {
  cx: 20.48px;
  cy: 20.5px;
  rx: 2.5px;
  ry: 9px;
}

.ft5dv1b6b {
  fill: none;
}

.leo8wkb4p {
  stroke: var(--svg-color--0f3d7d, #0f3d7d);
}

.p1cjgipri {
  stroke-width: var(--svg-stroke-width--1-03px, 1.03px);
  d: path("M12 17.5h17.09M12 23.5h16.97");
}

.x2hv08b3o {
  fill: var(--svg-color--4c8de9, #4c8de9);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.y6p0obbnm {
  cx: 20.48px;
  cy: 20.5px;
  r: 9px;
  fill: var(--svg-color--76afff, #76afff);
}
</style><path class="x2hv08b3o"/><g transform="translate(-.1 -.1)" class="leo8wkb4p"><circle class="y6p0obbnm"/><g class="ft5dv1b6b"><ellipse class="bizw7wbdi"/><path class="p1cjgipri"/></g></g>`,
		"fallback": "vscode-icons:folder-type-domain",
	});
}

export default Component;
