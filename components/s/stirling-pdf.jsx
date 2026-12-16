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
		"content": `<style>.bbnux5bft {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.375 30.25c1.25 1.5 2.25 3.25 4.5 3.25h3c2.75 0 5-1.75 5-4.5s-2.371-4.191-5-5l-3.25-1c-2.628-.809-4.5-2.25-4.5-5s1.75-4.5 4.5-4.5h3c2.25 0 3.25.5 4.5 2.25M21.25 42.5l19-18l-3 15zm8.724-36.931c.9-.161 1.863-.033 2.603.345c.74.379 1.173.965 1.173 1.587M7.75 39a3 3 0 0 0 3 2.999M35.474 8.068c.9-.16 1.863-.033 2.603.345c.74.379 1.173.965 1.173 1.587m-28.5-.596c-1.856.535-3 1.526-3 2.597m26-4.501v23.157m-23-21.253l19.224-3.835M39.25 10v15.447M35.474 8.068l-1.723.462M7.75 12.001v27.015m3 2.984l10.512.488");
}
</style><path class="bbnux5bft"/>`,
		"fallback": "arcticons:stirling-pdf",
	});
}

export default Component;
