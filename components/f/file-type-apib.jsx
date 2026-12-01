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
		"content": `<style>.d-yn6vbvd {
  fill: var(--svg-color--a0b3c1, #a0b3c1);
  d: path("M16 13.1a5 5 0 0 0 4.95-4.94A5.06 5.06 0 0 0 16 3.12a5 5 0 0 0-4.95 4.95A5.06 5.06 0 0 0 16 13.1m0-1.31a3.64 3.64 0 0 1-3.64-3.64a3.64 3.64 0 1 1 7.28 0A3.64 3.64 0 0 1 16 11.8m9.05 17.08a4.95 4.95 0 1 0-4.94-4.95a5 5 0 0 0 4.94 4.95m0-1.3a3.64 3.64 0 0 1-3.64-3.65a3.64 3.64 0 1 1 7.28 0a3.64 3.64 0 0 1-3.64 3.64m-18.1 1.31a4.95 4.95 0 1 0 0-9.9a4.95 4.95 0 1 0 0 9.9m0-1.3a3.64 3.64 0 0 1-3.64-3.65a3.7 3.7 0 0 1 3.64-3.64a3.7 3.7 0 0 1 3.64 3.64a3.64 3.64 0 0 1-3.64 3.64");
}

.h__wtw7-s {
  fill: var(--svg-color--a0b3c1, #a0b3c1);
  d: path("m18.05 12.27l4.76 7.46l.38.56l1.12-.65l-.38-.56l-4.76-7.47l-.37-.65l-1.12.65zm-5.22-.75l-4.76 7.47l-.38.56l1.12.65l.38-.47l4.76-7.46l.37-.56l-1.12-.75z");
}

.vck8snk-e {
  cx: 6.95px;
  cy: 23.93px;
  r: 1.68px;
  fill: var(--svg-color--5e9cff, #5e9cff);
}
</style><g transform="translate(.28)scale(.98666)"><path class="h__wtw7-s"/><path class="d-yn6vbvd"/><circle class="vck8snk-e"/></g>`,
		"fallback": "vscode-icons:file-type-apib",
	});
}

export default Component;
