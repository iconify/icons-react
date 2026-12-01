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
		"content": `<style>.a8v4lmbpq {
  fill: var(--svg-color--ce3d40, #ce3d40);
  d: path("M20.85 17.09h9.02v1.33h-9.02Zm5.32 2.66l2.7 3.98h-1.53l-1.97-2.6l-2 2.6h-1.52l2.7-3.98Z");
}

.kjluy9bvg {
  fill: var(--svg-color--50b2dd, #50b2dd);
  d: path("M7.93 18.06a6 6 0 0 1-1.02.28a6 6 0 0 1-1.09.1a3.6 3.6 0 0 1-2.7-.96a3.8 3.8 0 0 1-.93-2.78a5 5 0 0 1 .27-1.6a4 4 0 0 1 .76-1.21a3.4 3.4 0 0 1 1.18-.79a4 4 0 0 1 1.5-.28a7 7 0 0 1 1.08.08a5 5 0 0 1 .95.27v1.22a4 4 0 0 0-.97-.36a5 5 0 0 0-1.03-.12a2 2 0 0 0-.93.2a2 2 0 0 0-.76.53a3 3 0 0 0-.53.87a3 3 0 0 0-.19 1.15a2.8 2.8 0 0 0 .65 2a2.4 2.4 0 0 0 1.8.67A4 4 0 0 0 7 17.22a4 4 0 0 0 .94-.36ZM13 8.96h-2.2V7.92h3.47v9.35h2.2v1.07h-5.92v-1.07H13Z");
}
</style><path class="a8v4lmbpq"/><path class="kjluy9bvg"/>`,
		"fallback": "vscode-icons:file-type-commitlint",
	});
}

export default Component;
