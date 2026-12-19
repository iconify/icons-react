import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wu3e2zbqi.css';
import '../../css/u/uhrv22bwh.css';
import '../../css/v/v026g4akn.css';
import '../../css/x/xhptb9j2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wu3e2zbqi"/><path class="uhrv22bwh"/><path class="v026g4akn"/><path class="xhptb9j2g"/></g>`,
		"fallback": "fmicon:bucket-bulk",
	});
}

export default Component;
