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
		"content": `<style>.ieh3s1z2p {
  fill: currentColor;
  d: path("M16.75 19a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5zm3.5-4a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1 0-1.5zm-3.5-4a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5z");
}
</style><path class="ieh3s1z2p"/>`,
		"fallback": "fluent:divider-horizontal-text-24-regular",
	});
}

export default Component;
