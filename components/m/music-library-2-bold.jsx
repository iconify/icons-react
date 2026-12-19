import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g9crybujb.css';
import '../../css/h/h-xr8esyh.css';
import '../../css/u/uqx1zf7pa.css';
import '../../css/y/ye0_joa8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g9crybujb"/><path class="h-xr8esyh"/><path class="uqx1zf7pa"/><path class="ye0_joa8j"/></g>`,
		"fallback": "fmicon:music-library-2-bold",
	});
}

export default Component;
