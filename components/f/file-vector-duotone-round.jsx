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

.gdc4pvbwm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10V7a4 4 0 0 1 4-4h4m6 6v1m-6-7l6 6m-6-6v4a2 2 0 0 0 2 2h4m-9 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Zm-6 6a1 1 0 1 1 2 0a1 1 0 0 1-2 0m14 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0M4 15h6m4 0h6M5 20c0-3 2-5 5-5m9 5c0-3-2-5-5-5");
}

.m7naqeb1h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l.034.034q-.01-.01-.022-.004a.02.02 0 0 0-.012.018V7a2 2 0 0 0 2 2h3.952a.02.02 0 0 0 .018-.012q.006-.012-.004-.022L19 9v1H5V7a4 4 0 0 1 4-4Z");
}
</style><g class="ft5dv1b6b"><path class="m7naqeb1h"/><path class="gdc4pvbwm"/></g>`,
		"fallback": "coolicons:file-vector-duotone-round",
	});
}

export default Component;
