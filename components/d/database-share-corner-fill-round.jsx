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
		"content": `<style>.w_2od4bev {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 12.794 7.743 13 9 13a10 10 0 0 0 2.616-.332a.996.996 0 0 1 1.229.699a1 1 0 0 1-.699 1.229c-1.804.496-3.858.534-5.688.147c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.281.271 2.664.288 3.953.058a1 1 0 0 1 1.16.808a1 1 0 0 1-.808 1.16c-2.183.39-4.865.204-6.866-.796c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v5.128a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0M22 19a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><path class="w_2od4bev"/>`,
		"fallback": "coolicons:database-share-corner-fill-round",
	});
}

export default Component;
