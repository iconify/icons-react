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

.jsksgvbge {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 5 5m10 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 15 5m-6 8v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7H4a1 1 0 0 1-1-1v-.5A1.503 1.503 0 0 1 4.5 10h5a1.503 1.503 0 0 1 1.5 1.5v.5a1 1 0 0 1-1 1Zm10 5v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2h-1a.694.694 0 0 1-.649-.936l2.406-6.415a1 1 0 0 1 .936-.649h.614a1 1 0 0 1 .936.649l2.406 6.415A.694.694 0 0 1 20 18Z");
}

.y_bsvac3e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 13v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7H4a1 1 0 0 1-1-1v-.5A1.5 1.5 0 0 1 4.5 10h5a1.5 1.5 0 0 1 1.5 1.5v.5a1 1 0 0 1-1 1zm10 5v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2h-1a.693.693 0 0 1-.649-.936l2.406-6.415a1 1 0 0 1 .936-.649h.614a1 1 0 0 1 .936.649l2.406 6.415A.693.693 0 0 1 20 18zM5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="ft5dv1b6b"><path class="jsksgvbge"/><path class="y_bsvac3e"/></g>`,
		"fallback": "coolicons:restroom-duotone-round",
	});
}

export default Component;
