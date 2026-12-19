import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avpsljb6n.css';
import '../../css/h/h77wl3btc.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/c/cse3kpz6v.css';
import '../../css/g/gjsm6vkkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="avpsljb6n"/><path class="h77wl3btc"/><path class="p5yhjj79m"/><path class="cse3kpz6v"/><path class="gjsm6vkkx"/></g>`,
		"fallback": "fmicon:firstline-bold",
	});
}

export default Component;
