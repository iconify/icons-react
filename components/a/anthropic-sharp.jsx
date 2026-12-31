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
		"content": `<style>.xus5-02we {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14.85 5l5.6 14m-16.9 0l5.6-14l5.6 14m-9.5-4.25h7.8");
}
</style><path class="xus5-02we"/>`,
		"fallback": "coolicons:anthropic-sharp",
	});
}

export default Component;
