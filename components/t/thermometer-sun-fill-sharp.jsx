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
		"content": `<style>.hi1x7wbou {
  fill: currentColor;
  d: path("M6 11.423V5a3 3 0 1 1 6 0v6.423a5.473 5.473 0 1 1-6 0m12.243-9.08a1.002 1.002 0 0 1 1.673.448c.092.346-.007.714-.259.966l-1.414 1.415a1 1 0 0 1-1.415-1.415Zm-3.075 2.893A3.001 3.001 0 0 1 14 11a1 1 0 0 1 0-2a.997.997 0 0 0 1-1a.997.997 0 0 0-1-1a1 1 0 0 1 0-2c.401-.001.799.079 1.168.236M21 7a1 1 0 0 1 0 2h-2a1 1 0 0 1 0-2Zm-1.343 5.243a1.002 1.002 0 0 1-.448 1.673a1 1 0 0 1-.966-.259l-1.415-1.414a1 1 0 0 1 1.415-1.415Z");
}
</style><path class="hi1x7wbou"/>`,
		"fallback": "coolicons:thermometer-sun-fill-sharp",
	});
}

export default Component;
