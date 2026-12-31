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
		"content": `<style>.tblb5bonj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 19H3v-4h13m-8 0v4M19 5c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3M3 2l19 19");
}
</style><path class="tblb5bonj"/>`,
		"fallback": "coolicons:cigarette-off-sharp",
	});
}

export default Component;
