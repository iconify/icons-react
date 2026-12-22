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

.hxh4uftxp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2h-4a4 4 0 0 0-4 4v2a7.7 7.7 0 0 0 .567 3v1H5V3h8Zm-2-1l-4-4v4Zm4 7v2c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4v-2Z");
}

.j7e9l0b4q {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.567M19 11V9m-6-6l6 6m-6-6v6h6m-1 6h3v2c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-2z");
}
</style><g class="ft5dv1b6b"><path class="hxh4uftxp"/><path class="j7e9l0b4q"/></g>`,
		"fallback": "coolicons:file-shield-corner-duotone-sharp",
	});
}

export default Component;
