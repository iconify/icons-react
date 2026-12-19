import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qh778zb4x.css';
import '../../css/w/wkn8k7bxu.css';
import '../../css/d/doz4-mp1s.css';
import '../../css/i/irw5ehsqm.css';
import '../../css/r/rygktqbdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qh778zb4x"/><path class="wkn8k7bxu"/><path class="doz4-mp1s"/><path class="irw5ehsqm"/><path class="rygktqbdz"/></g>`,
		"fallback": "fmicon:hierarchy-2-outline",
	});
}

export default Component;
