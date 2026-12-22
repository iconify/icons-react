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
		"content": `<style>.a646vub1z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.471M19 11.173V9m-6-6l6 6m-6-6v6h6m1 11a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.ft5dv1b6b {
  fill: none;
}

.jcspo4bcd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2.238a6.832 6.832 0 0 0-7.529 8.784V21H5V3Zm0 5h4l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="jcspo4bcd"/><path class="a646vub1z"/></g>`,
		"fallback": "coolicons:file-search-corner-duotone-sharp",
	});
}

export default Component;
