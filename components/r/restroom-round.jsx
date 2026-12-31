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
		"content": `<style>.ltu201b2l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 13v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7H4a1 1 0 0 1-1-1v-.5A1.5 1.5 0 0 1 4.5 10h5a1.5 1.5 0 0 1 1.5 1.5v.5a1 1 0 0 1-1 1zm10 5v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2h-1a.693.693 0 0 1-.649-.936l2.406-6.415a1 1 0 0 1 .936-.649h.614a1 1 0 0 1 .936.649l2.406 6.415A.693.693 0 0 1 20 18zM5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><path class="ltu201b2l"/>`,
		"fallback": "coolicons:restroom-round",
	});
}

export default Component;
