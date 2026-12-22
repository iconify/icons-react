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
		"content": `<style>.kjo-37bzo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.414 20.593C6.505 18.485 3 14.681 3 10a7 7 0 1 1 14 0M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m6 12v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><path class="kjo-37bzo"/>`,
		"fallback": "coolicons:map-pin-edit-corner-round",
	});
}

export default Component;
