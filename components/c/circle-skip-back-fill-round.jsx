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
		"content": `<style>.wlz4ovbna {
  fill: currentColor;
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107m9.634 1.006l-1 1.5a2.5 2.5 0 0 0 0 2.774l1 1.5A2.5 2.5 0 0 0 17 13.5v-3a2.5 2.5 0 0 0-4.58-1.387M9 15V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0");
}
</style><path class="wlz4ovbna"/>`,
		"fallback": "coolicons:circle-skip-back-fill-round",
	});
}

export default Component;
