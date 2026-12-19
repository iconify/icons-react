import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f6exyg_km.css';
import '../../css/s/sfgq-giep.css';
import '../../css/y/y7moimbnv.css';
import '../../css/f/fy-c92bug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f6exyg_km"/><path class="sfgq-giep"/><path class="y7moimbnv"/><path class="fy-c92bug"/></g>`,
		"fallback": "fmicon:forward-15-seconds-outline",
	});
}

export default Component;
