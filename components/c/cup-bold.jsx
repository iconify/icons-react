import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wn8p82bwd.css';
import '../../css/i/ip03i7s4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wn8p82bwd"/><path class="ip03i7s4g"/></g>`,
		"fallback": "fmicon:cup-bold",
	});
}

export default Component;
