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
		"content": `<style>.e247zbb2g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2a4 4 0 0 0-2.832 1.168l-3 3a4.01 4.01 0 0 0-.945 4.165l.314.942V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}

.fj1hdcb2e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.537M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m0 6l-3 3h4l-3 3");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="e247zbb2g"/><path class="fj1hdcb2e"/></g>`,
		"fallback": "coolicons:file-zap-corner-duotone",
	});
}

export default Component;
