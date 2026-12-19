import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mcsdwobde.css';
import '../../css/w/w-21en70v.css';
import '../../css/l/l8d3x4bez.css';
import '../../css/n/nx-znmb4a.css';
import '../../css/q/qi80wxxfq.css';
import '../../css/t/tjgw4qb5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mcsdwobde"/><path class="w-21en70v"/><path class="l8d3x4bez"/><path class="nx-znmb4a"/><path class="qi80wxxfq"/><path class="tjgw4qb5o"/></g>`,
		"fallback": "fmicon:keyboard-open-outline",
	});
}

export default Component;
