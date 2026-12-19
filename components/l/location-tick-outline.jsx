import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u10os4xvk.css';
import '../../css/k/kdnneji2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u10os4xvk"/><path class="kdnneji2p"/></g>`,
		"fallback": "fmicon:location-tick-outline",
	});
}

export default Component;
