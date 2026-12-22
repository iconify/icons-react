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
		"content": `<style>.hzdgvpebv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.091 20.849A4 4 0 0 1 11 21H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4c1.223 0 2.317.549 3.051 1.413M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m7 13l4 4m0-4l-4 4");
}
</style><path class="hzdgvpebv"/>`,
		"fallback": "coolicons:agent-close-corner-round",
	});
}

export default Component;
