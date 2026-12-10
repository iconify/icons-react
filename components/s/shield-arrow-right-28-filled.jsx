import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":28,"height":28};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.oy_421b7b {
  fill: currentColor;
  d: path("M20.5 14a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13M13.61 2.11c.24-.15.54-.15.78 0c5.24 3.2 9.39 3.64 9.43 3.64c.38.04.68.36.68.75V14q0 .078-.003.155a7.5 7.5 0 0 0-9.435 11.508a14 14 0 0 1-.842.307a.83.83 0 0 1-.44 0C13.36 25.84 3.5 22.68 3.5 14V6.5c0-.39.29-.71.68-.75c.04 0 4.19-.44 9.43-3.64m8.244 15.037a.5.5 0 1 0-.707.707L23.293 20H16.5a.5.5 0 0 0 0 1h6.793l-2.146 2.146a.5.5 0 1 0 .707.707l3-3a.5.5 0 0 0 .146-.35v-.006a.5.5 0 0 0-.146-.35z");
}
</style><path class="oy_421b7b"/>`,
		"fallback": "fluent:shield-arrow-right-28-filled",
	});
}

export default Component;
