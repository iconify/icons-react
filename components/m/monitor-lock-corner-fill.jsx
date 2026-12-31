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
		"content": `<style>.sasi-bbcn {
  fill: currentColor;
  d: path("M6 3h12a3 3 0 0 1 3 3v4.337a1 1 0 0 1-1.333.943a5 5 0 0 0-2.119-.266a4.9 4.9 0 0 0-2.036.642a4.9 4.9 0 0 0-1.584 1.431a4.95 4.95 0 0 0-.843 1.961c-.031.16-.101.31-.203.437a3.96 3.96 0 0 0-.807 1.716a1 1 0 0 1-.98.799H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3m16 15v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18m-5-2h2a1 1 0 0 0-2 0m-1 4h4v-2h-4Zm-7 1H6a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2");
}
</style><path class="sasi-bbcn"/>`,
		"fallback": "coolicons:monitor-lock-corner-fill",
	});
}

export default Component;
