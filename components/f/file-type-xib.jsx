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
		"content": `<style>.un2ccccaq {
  fill: var(--svg-color--fdcd31, #fdcd31);
  stroke: var(--svg-color--e9ad0f, #e9ad0f);
  stroke-width: var(--svg-stroke-width--0-42px, 0.42px);
  d: path("m20.2 14.47l-2.83-2.81l6.35-6.33l2.8 2.78zM6.28 22.72l6.9-6.9l2.83 2.82l-6.9 6.9zm-.69.7l2.81 2.8l-6.1 3.34a.01.01 0 0 1-.02-.02Zm23.5-17.83l-1.94 1.94l-2.83-2.84l1.85-1.86a1.3 1.3 0 0 1 1.71.02l1.2 1.23a1.2 1.2 0 0 1 .01 1.51m-9.76 15l2.83-2.84l2.77 2.77l-2.84 2.83zm1.92-3.19l-2.3 2.3a.4.4 0 0 1-.53 0l-14-14a1.4 1.4 0 0 1 0-1.99l.94-.94a1.27 1.27 0 0 1 1.79 0l14.09 14.09a.4.4 0 0 1 0 .54m2.11 6.04l1.62-1.63a1.04 1.04 0 0 1 1.35-.11a14 14 0 0 1 1.93 1.57c2.14 2.37 1.45 5.72 1.31 6.31a.01.01 0 0 1-.02 0A5 5 0 0 0 28.12 28c-1.02-.73-1.82-.67-2.76-1.11a4.7 4.7 0 0 1-2.16-2.19a1 1 0 0 1 .16-1.26");
}
</style><path class="un2ccccaq"/>`,
		"fallback": "vscode-icons:file-type-xib",
	});
}

export default Component;
