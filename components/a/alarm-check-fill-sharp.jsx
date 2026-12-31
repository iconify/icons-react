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
		"content": `<style>.vheu90jgo {
  fill: currentColor;
  d: path("m2.293 5.293l3-3a.999.999 0 1 1 1.414 1.414l-3 3a.999.999 0 1 1-1.414-1.414m16.414-3l3 3a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 1.414-1.414M3.708 9.496c1.934-4.578 7.216-6.721 11.795-4.786a9 9 0 0 1 4.787 11.793A9 9 0 0 1 8.497 21.29c-4.578-1.934-6.724-7.215-4.789-11.794m4.999 2.797a.999.999 0 1 0-1.414 1.414l3 3a1 1 0 0 0 1.475-.067l5-6a1 1 0 1 0-1.536-1.28l-4.299 5.159Z");
}
</style><path class="vheu90jgo"/>`,
		"fallback": "coolicons:alarm-check-fill-sharp",
	});
}

export default Component;
