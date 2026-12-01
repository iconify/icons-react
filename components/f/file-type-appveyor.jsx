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
		"content": `<style>.uv81tfuxw {
  fill: var(--svg-color--00b3e0, #00b3e0);
  d: path("M15.99 2.13a13.84 13.84 0 0 1 .09 27.68h-.09a13.84 13.84 0 0 1 0-27.68");
}

.wm6di8u5m {
  fill: var(--svg-color--fff, #fff);
  d: path("m12.05 27.67l5.28-5.11a6.5 6.5 0 0 1-5.64-1.26a6.7 6.7 0 0 1-2.42-6.09l-4.75 5.2a9 9 0 0 1-.8-3.32l8.33-6.54a7 7 0 0 1 8.33 0a6.77 6.77 0 0 1 1.26 9.05l-6.1 8.7a12 12 0 0 1-3.5-.63Z");
}

.yj5a3hbka {
  fill: var(--svg-color--00b3e0, #00b3e0);
  d: path("M19.4 18.61a4.34 4.34 0 1 1-6.82-5.37a4.63 4.63 0 0 1 6.28-.8a4.3 4.3 0 0 1 .53 6.17");
}
</style><path class="uv81tfuxw"/><path class="wm6di8u5m"/><path class="yj5a3hbka"/>`,
		"fallback": "vscode-icons:file-type-appveyor",
	});
}

export default Component;
