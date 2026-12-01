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
		"content": `<style>.ha2py8-sv {
  fill: var(--svg-color--e64a19, #e64a19);
  d: path("m3.56 21.9l10.83-10.85l1.58-1.58l1.58 1.58l8 8l-.01.04l-.16.46l-.18.45l-.2.45l-.22.43l-.2.35l-8.61-8.6L4.7 23.9a13 13 0 0 1-1.15-2.01");
}

.xqjd5vt5u {
  fill: var(--svg-color--474747, #474747);
  d: path("M15.97 2.13a13.84 13.84 0 1 1-10.45 22.9l.49-.5l.35-.35l.36-.36l.35-.35l.02-.02a11.58 11.58 0 1 0-2.47-4.97l-.77.77l-1.03 1.03A13.84 13.84 0 0 1 15.97 2.12");
}
</style><path class="ha2py8-sv"/><path class="xqjd5vt5u"/>`,
		"fallback": "vscode-icons:file-type-light-openhab",
	});
}

export default Component;
