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
		"content": `<style>.xuiesu24g {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 12.794 7.743 13 9 13c.887 0 1.777-.1 2.633-.337a1.001 1.001 0 0 1 .534 1.928c-1.809.501-3.872.54-5.709.152c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.247.263 2.555.284 3.813.083a1 1 0 0 1 1.145.829A1 1 0 0 1 11 19.843c-2.145.344-4.73.153-6.69-.827c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.343a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0M22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18m-5-2h2a1 1 0 0 0-2 0m-1 4h4v-2h-4Z");
}
</style><path class="xuiesu24g"/>`,
		"fallback": "coolicons:database-lock-corner-fill",
	});
}

export default Component;
