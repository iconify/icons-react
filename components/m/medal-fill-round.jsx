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
		"content": `<style>.wnolokb-k {
  fill: currentColor;
  d: path("M16.846 9.625A8 8 0 0 0 12.001 8h-.002a8 8 0 0 0-4.845 1.625l-1.786-5.36A1.72 1.72 0 0 1 7 2h2.382a2 2 0 0 1 1.789 1.106L12 4.764l.829-1.658A2 2 0 0 1 14.618 2H17a1.72 1.72 0 0 1 1.632 2.265Zm-.683 2.048l-.001.005q.279.269.521.57c.091.114.172.236.262.351a6.002 6.002 0 0 1-8.92 7.895a6 6 0 0 1-.97-7.895c.09-.115.171-.236.262-.351q.242-.301.521-.57l-.001-.005a6.006 6.006 0 0 1 8.326 0");
}
</style><path class="wnolokb-k"/>`,
		"fallback": "coolicons:medal-fill-round",
	});
}

export default Component;
