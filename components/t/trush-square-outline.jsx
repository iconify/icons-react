import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/a/amnpr4b2g.css';
import '../../css/f/fcmwfacwh.css';
import '../../css/c/cgyg66cbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="amnpr4b2g"/><path class="fcmwfacwh"/><path class="cgyg66cbb"/></g>`,
		"fallback": "fmicon:trush-square-outline",
	});
}

export default Component;
