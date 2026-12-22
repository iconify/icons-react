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
		"content": `<style>.bw96sw3ax {
  d: path("M8 7a1 1 0 1 1-2 0a1 1 0 0 1 2 0m5.293 10.293L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707M8 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ypl8q0bay {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 3h12a4 4 0 0 1 .178 7.999l-.046.001H6a4 4 0 0 1 0-8m5.875 12.875A3 3 0 0 0 11 18v2a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h6.336a1.002 1.002 0 0 1 .707 1.707Z");
}
</style><g class="cuyn6tgcc"><path class="ypl8q0bay"/><path class="bw96sw3ax"/></g>`,
		"fallback": "coolicons:server-edit-corner-bulk-round",
	});
}

export default Component;
