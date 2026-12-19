import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/p/pgiqjhbzh.css';
import '../../css/h/hp84pseen.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="pgiqjhbzh"/><path class="hp84pseen"/></g>`,
		"fallback": "fmicon:augur-rep-outline",
	});
}

export default Component;
