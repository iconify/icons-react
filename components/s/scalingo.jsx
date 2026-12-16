import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ignp8n1is {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.078 7.778c1.228-2.104 3.979-2.889 6.145-1.755c2.166 1.135 2.927 3.761 1.7 5.865l-8.311 14.24c-1.228 2.104-3.979 2.89-6.145 1.754s-2.927-3.76-1.7-5.865zm6.31 14.094c1.228-2.104 3.979-2.889 6.145-1.755c2.166 1.136 2.927 3.761 1.7 5.865l-8.311 14.24c-1.228 2.104-3.979 2.89-6.145 1.754s-2.928-3.76-1.7-5.865z");
}
</style><path class="ignp8n1is"/>`,
		"fallback": "arcticons:scalingo",
	});
}

export default Component;
