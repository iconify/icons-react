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
		"content": `<style>.hthy59bjj {
  fill: currentColor;
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107M9 15V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0m6.4-6.8l-4 3a1 1 0 0 0 0 1.6l4 3A.999.999 0 0 0 17 15V9a.998.998 0 0 0-1.6-.8");
}
</style><path class="hthy59bjj"/>`,
		"fallback": "coolicons:circle-skip-back-fill-sharp",
	});
}

export default Component;
