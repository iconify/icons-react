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
		"content": `<style>.t8w2ksbta {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L13.5 15.914l-4.793 4.793A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4c0-.265.105-.52.293-.707L8.086 10.5L1.293 3.707a.999.999 0 1 1 1.414-1.414m8.207 5.379l4.379-4.379a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-4.379 4.379Z");
}
</style><path class="t8w2ksbta"/>`,
		"fallback": "coolicons:pencil-off-fill-sharp",
	});
}

export default Component;
