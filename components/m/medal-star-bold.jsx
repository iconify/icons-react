import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xr_lvpbrk.css';
import '../../css/c/c3j4hubmz.css';
import '../../css/h/h1-jxwt6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xr_lvpbrk"/><path class="c3j4hubmz"/><path class="h1-jxwt6l"/></g>`,
		"fallback": "fmicon:medal-star-bold",
	});
}

export default Component;
