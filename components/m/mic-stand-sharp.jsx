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
		"content": `<style>.d5h9wob9f {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.1593 11.2861C6.8389 11.6963 5.4054 11.5109 4.2329 10.7782C2.0082 9.3881 1.3316 6.4576 2.7218 4.2329C4.1119 2.0082 7.0424 1.3316 9.2671 2.7218C10.4396 3.4545 11.2347 4.6617 11.4448 6.0282L22 13.8615L19.827 17.3392ZM5.3322 11.2835L10.2031 3.4883M11 12.7598L11 22M5 22L17 22");
}
</style><path class="d5h9wob9f"/>`,
		"fallback": "keyline-icons:mic-stand-sharp",
	});
}

export default Component;
