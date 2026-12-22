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
		"content": `<style>.eq25uh-uq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2a4 4 0 0 0-2.832 1.168l-3 3a4.01 4.01 0 0 0-.945 4.165l.314.942V21H5V3Zm0 5h4l-4-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.hlv8lvbcl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h7.537M19 11V9m-6-6l6 6m-6-6v6h6m0 6l-3 3h4l-3 3");
}
</style><g class="ft5dv1b6b"><path class="eq25uh-uq"/><path class="hlv8lvbcl"/></g>`,
		"fallback": "coolicons:file-zap-corner-duotone-sharp",
	});
}

export default Component;
