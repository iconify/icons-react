import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/af8_2dbyi.css';
import '../../css/f/f_e_u0buz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="af8_2dbyi"/><path class="f_e_u0buz"/></g>`,
		"fallback": "fmicon:home-trend-down-bulk",
	});
}

export default Component;
