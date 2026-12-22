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
		"content": `<style>.jc-jjbbcr {
  fill: currentColor;
  d: path("M11 18v3a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a4.9 4.9 0 0 1 1.379 1.982a1 1 0 0 1-1.367 1.257a2.95 2.95 0 0 0-1.808-.254c-.616.1-1.184.394-1.622.838l-4 4A3 3 0 0 0 11 18m2 3v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="jc-jjbbcr"/>`,
		"fallback": "coolicons:house-edit-corner-fill-round",
	});
}

export default Component;
