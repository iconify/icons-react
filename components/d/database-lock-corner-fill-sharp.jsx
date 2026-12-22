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
		"content": `<style>.lk6a1ccqo {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.421.3 2.993.291 4.408-.034a1 1 0 0 1 1.199.751a1 1 0 0 1-.751 1.199a12.5 12.5 0 0 1-5.269.041c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.247.263 2.555.284 3.813.083a1 1 0 0 1 1.145.829A1 1 0 0 1 11 19.843c-2.145.344-4.73.153-6.69-.827c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.343a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0M22 17v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0a1 1 0 0 1 1 1m-3-1a1 1 0 0 0-2 0Zm-3 2v2h4v-2Z");
}
</style><path class="lk6a1ccqo"/>`,
		"fallback": "coolicons:database-lock-corner-fill-sharp",
	});
}

export default Component;
