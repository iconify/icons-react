import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ydbyibrrn.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/v/vk4fh1ivk.css';
import '../../css/r/rqzfqob2l.css';
import '../../css/e/en26gwbbd.css';
import '../../css/h/hcaqd3ruc.css';
import '../../css/u/uofh2rblg.css';
import '../../css/m/mfcu6cbcw.css';
import '../../css/g/gnabonamx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ydbyibrrn"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="vk4fh1ivk"/><path class="rqzfqob2l"/><path class="en26gwbbd"/><path class="hcaqd3ruc"/><path class="uofh2rblg"/><path class="mfcu6cbcw"/><path class="gnabonamx"/></g>`,
		"fallback": "fmicon:bitcoin-card-outline",
	});
}

export default Component;
