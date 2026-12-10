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
		"content": `<style>.mwdu4tbuz {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m-5.49 10H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12l-.001.023a6.5 6.5 0 0 0-1.49-.706V6.5c-1.27-.22-4.15-.91-7.5-2.87C8.66 5.6 5.77 6.28 4.51 6.5V12c.001 5.107 5.333 7.62 7.133 8.321a6.5 6.5 0 0 0 1.006 1.502c-.235.085-.386.134-.428.147a.8.8 0 0 1-.43 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99m5.89 11.889a.5.5 0 0 0-.5.5V17h-2.505a.5.5 0 0 0 0 1h2.506v2.504a.5.5 0 0 0 1 0V18h2.496a.5.5 0 0 0 0-1H18v-2.501a.5.5 0 0 0-.5-.5");
}
</style><path class="mwdu4tbuz"/>`,
		"fallback": "fluent:shield-add-24-regular",
	});
}

export default Component;
