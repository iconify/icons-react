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
		"content": `<style>.d-0x2dbhm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h3.537M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m0 6l-3 3h4l-3 3");
}

.ft5dv1b6b {
  fill: none;
}

.y60wp5sgr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2a4 4 0 0 0-2.832 1.168l-3 3a4.01 4.01 0 0 0-.945 4.165l.314.942V21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="y60wp5sgr"/><path class="d-0x2dbhm"/></g>`,
		"fallback": "coolicons:file-zap-corner-duotone-round",
	});
}

export default Component;
