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
		"content": `<style>.ns3igp9jc {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m4.632 5.672l4 7A1 1 0 0 1 17 18h-2v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3H7a1 1 0 0 1-.868-1.496l4-7A1 1 0 0 1 11 9h2c.359 0 .69.192.868.504");
}
</style><path class="ns3igp9jc"/>`,
		"fallback": "coolicons:woman-fill-sharp",
	});
}

export default Component;
