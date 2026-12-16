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
		"content": `<style>.nduc1u_jy {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 17L7 17L7 22L2 22L2 17ZM17 2L22 2L22 7L17 7L17 2ZM7 17L17 7");
}
</style><path class="nduc1u_jy"/>`,
		"fallback": "keyline-icons:vector-line-sharp",
	});
}

export default Component;
