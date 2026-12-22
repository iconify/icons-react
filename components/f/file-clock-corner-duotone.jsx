import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.m3bldxbjq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-2.5l-.408.776a1.48 1.48 0 0 1-.807.691q-.209.073-.412.161l-.002.001a8 8 0 0 0-4.621 9.382V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}

.n527vwb2e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.25M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-5 9a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><g class="ft5dv1b6b"><path class="m3bldxbjq"/><path class="n527vwb2e"/></g>`,
		"fallback": "coolicons:file-clock-corner-duotone",
	});
}

export default Component;
