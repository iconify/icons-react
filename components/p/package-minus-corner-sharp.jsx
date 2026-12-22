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
		"content": `<style>.o8tpafu7v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v12h7.535M20 13V8M4 8l2-4h12l2 4M4 8h16m-5 9h6");
}
</style><path class="o8tpafu7v"/>`,
		"fallback": "coolicons:package-minus-corner-sharp",
	});
}

export default Component;
