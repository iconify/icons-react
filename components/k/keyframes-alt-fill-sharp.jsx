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
		"content": `<style>.q7nhs7bvk {
  fill: currentColor;
  d: path("m6.707 7.293l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414l4-4a.997.997 0 0 1 1.414 0m10 4a1 1 0 0 1 0 1.414l-4 4a.999.999 0 1 1-1.414-1.414L14.586 12l-3.293-3.293a.999.999 0 1 1 1.414-1.414Zm6 0a1 1 0 0 1 0 1.414l-4 4a.999.999 0 1 1-1.414-1.414L20.586 12l-3.293-3.293a1 1 0 0 1 1.414-1.414Z");
}
</style><path class="q7nhs7bvk"/>`,
		"fallback": "coolicons:keyframes-alt-fill-sharp",
	});
}

export default Component;
