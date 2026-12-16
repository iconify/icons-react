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
		"content": `<style>.eva2ztgre {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.405 17.314v14.013c0 1.496-.8 2.888-2.088 3.629l-12.592 7.288c-1.259.726-2.829-.178-2.829-1.63v-2.666l10.562-6.147a2.63 2.63 0 0 0 1.318-2.281v-5.215l-11.88 7.022v-4.874c0-1.496.8-2.888 2.089-3.629l12.472-7.214c1.304-.77 2.948.178 2.948 1.704M15.571 38.719V22.127c0-1.496.8-2.874 2.104-3.63l14.783-8.546L26.4 6.174a4.47 4.47 0 0 0-4.622-.059l-13.095 7.57a4.19 4.19 0 0 0-2.088 3.629v14.502a4.51 4.51 0 0 0 2.68 4.118z");
}
</style><path class="eva2ztgre"/>`,
		"fallback": "arcticons:finst",
	});
}

export default Component;
