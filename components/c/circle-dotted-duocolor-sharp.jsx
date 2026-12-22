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
		"content": `<style>.emgme7b7k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3h.01m4.49 1.206h.01M19.794 7.5h.01M20.99 12H21m-1.206 4.5h.01M16.5 19.794h.01M12 21h.01M7.5 19.794h.01M4.206 16.5h.01M3 12h.01m1.196-4.5h.01M7.5 4.206h.01");
}
</style><path class="emgme7b7k"/>`,
		"fallback": "coolicons:circle-dotted-duocolor-sharp",
	});
}

export default Component;
