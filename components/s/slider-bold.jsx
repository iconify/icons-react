import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j6xr65zdt.css';
import '../../css/d/dm0cwzbmb.css';
import '../../css/n/n6rvhxnwc.css';
import '../../css/h/haiqryniw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j6xr65zdt"/><path class="dm0cwzbmb"/><path class="n6rvhxnwc"/><path class="haiqryniw"/></g>`,
		"fallback": "fmicon:slider-bold",
	});
}

export default Component;
