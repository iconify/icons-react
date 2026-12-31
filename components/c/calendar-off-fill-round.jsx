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
		"content": `<style>.bpg46ybmt {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-1.97-1.97A4.98 4.98 0 0 1 16 22H8a5 5 0 0 1-5-5v-7h5.586l-2-2H3.099a5 5 0 0 1 1.164-2.323l-2.97-2.97a.999.999 0 1 1 1.414-1.414M17 4.099A5.02 5.02 0 0 1 20.901 8H13c-.206 0-.407.064-.575.182L8.243 4H15V3a1 1 0 0 1 2 0ZM21 10v6.757L14.243 10Z");
}
</style><path class="bpg46ybmt"/>`,
		"fallback": "coolicons:calendar-off-fill-round",
	});
}

export default Component;
