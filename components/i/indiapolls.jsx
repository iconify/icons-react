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
		"content": `<style>.dptbzsk5g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.944 39.653c-1.429-12.806-1.429-18.5 0-31.306V5.5H27.556v2.847c1.429 12.806 1.429 18.5 0 31.306V42.5h11.388zm-18.5 0c-1.429-12.806-1.429-18.5 0-31.306V5.5H9.056v2.847c1.429 12.806 1.429 18.5 0 31.306V42.5h11.388z");
}
</style><path class="dptbzsk5g"/>`,
		"fallback": "arcticons:indiapolls",
	});
}

export default Component;
