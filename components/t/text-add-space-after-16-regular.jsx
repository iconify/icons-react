import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hydfbdbkj {
  fill: currentColor;
  d: path("M8 10.5a.5.5 0 0 1 .354.146l1.5 1.5a.5.5 0 1 1-.708.707L8 11.708l-1.146 1.146a.5.5 0 1 1-.708-.707l1.5-1.5l.077-.062A.5.5 0 0 1 8 10.5M13.5 7a.5.5 0 0 1 0 1h-11a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-11a.5.5 0 0 1 0-1z");
}
</style><path class="hydfbdbkj"/>`,
		"fallback": "fluent:text-add-space-after-16-regular",
	});
}

export default Component;
