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
		"content": `<style>.xkte4pb_i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m30.13 20.59l1.529 9.239a2.67 2.67 0 0 1-.745 2.323l-1.363 1.363l-2.84-9.508M24 21.3l-9.496-2.842l1.363-1.363a2.67 2.67 0 0 1 2.323-.745l9.136 1.628M33.38 15.7l-.06-.223a1.16 1.16 0 0 0-.807-.816l-.22-.06a1.96 1.96 0 0 0-1.997.409m-6.303 6.293l-4.687 4.679l-2.414-.32l-2 2.022l3.794 1.638l1.568 3.887l2.046-2.067l-.284-2.448l4.692-4.692m6.276-6.275c.492-.552.643-1.33.394-2.027m-3.248 4.89l2.859-2.858M30.3 15.01l-2.976 2.972");
}

.xm9uzjeuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="xm9uzjeuh"/><path class="xkte4pb_i"/>`,
		"fallback": "arcticons:cockpit",
	});
}

export default Component;
