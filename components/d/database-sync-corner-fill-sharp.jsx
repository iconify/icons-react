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
		"content": `<style>.d8oqiyb9x {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.281.271 2.664.288 3.953.058a1 1 0 0 1 1.16.808a1 1 0 0 1-.808 1.16a12.7 12.7 0 0 1-4.718-.069c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.247.263 2.555.284 3.813.083a1 1 0 0 1 1.145.829A1 1 0 0 1 11 19.843c-2.145.344-4.73.153-6.69-.827c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.663a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0m16.01 5.005A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="d8oqiyb9x"/>`,
		"fallback": "coolicons:database-sync-corner-fill-sharp",
	});
}

export default Component;
