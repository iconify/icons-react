import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i6apo745j.css';
import '../../css/y/yeyvx8bel.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i6apo745j"/><path class="yeyvx8bel"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:avalanche-avax-outline",
	});
}

export default Component;
