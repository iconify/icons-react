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
		"content": `<style>.yl_wpbbyu {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m-5.49 10H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12l-.001.023a6.5 6.5 0 0 0-8.35 9.8c-.236.085-.387.134-.43.147a.8.8 0 0 1-.429 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99m3.642 18.699a4 4 0 0 0 5.557-5.557zM17.5 13.5a4 4 0 0 0-3.309 6.248l5.557-5.557A4 4 0 0 0 17.5 13.5");
}
</style><path class="yl_wpbbyu"/>`,
		"fallback": "fluent:shield-prohibited-24-filled",
	});
}

export default Component;
