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
		"content": `<style>.ryp-5myum {
  fill: currentColor;
  d: path("M10 14H4.5A2.5 2.5 0 0 1 2 11.5V11h8zm4-2.5a2.5 2.5 0 0 1-2.5 2.5H11v-3h3zM5 10H2V6h3zm9 0H6V6h8zm-4-5H2v-.5A2.5 2.5 0 0 1 4.5 2H10zm1.5-3A2.5 2.5 0 0 1 14 4.5V5h-3V2z");
}
</style><path class="ryp-5myum"/>`,
		"fallback": "fluent:table-offset-16-filled",
	});
}

export default Component;
