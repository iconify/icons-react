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
		"content": `<style>.ems6hbbmg {
  fill: none;
  stroke: currentColor;
  d: path("M16.666 17.458c-2.016-3.022-1.207-7.12 1.815-9.137c3.02-2.016 7.12-1.207 9.136 1.75l13.777 20.425c2.017 3.022 1.207 7.12-1.814 9.137c-3.022 2.016-7.12 1.207-9.137-1.75l-5.977-8.868c-.738-.94-2.35-.81-3.296.137c-.81.81-1.005 2.754-1.28 4.503c0 .267-.065.47-.065.737a7.3 7.3 0 0 1-1.207 3.224a7.154 7.154 0 0 1-9.946 1.952a7.153 7.153 0 0 1-1.951-9.946a7.36 7.36 0 0 1 4.77-3.094c5.443-.81 6.448-6.924 5.443-8.601z");
}
</style><path class="ems6hbbmg"/>`,
		"fallback": "arcticons:activepieces",
	});
}

export default Component;
