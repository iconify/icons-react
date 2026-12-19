import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p5e-6ebro.css';
import '../../css/r/ryiax2bdf.css';
import '../../css/j/jz42tp5bt.css';
import '../../css/v/v9-q-2vub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p5e-6ebro"/><path class="ryiax2bdf"/><path class="jz42tp5bt"/><path class="v9-q-2vub"/></g>`,
		"fallback": "fmicon:binance-usd-busd-outline",
	});
}

export default Component;
