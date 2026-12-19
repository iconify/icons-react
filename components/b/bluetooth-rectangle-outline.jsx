import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kd8m3yite.css';
import '../../css/n/netv77bxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kd8m3yite"/><path class="netv77bxz"/></g>`,
		"fallback": "fmicon:bluetooth-rectangle-outline",
	});
}

export default Component;
