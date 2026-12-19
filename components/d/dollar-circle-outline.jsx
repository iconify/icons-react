import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s8dixqbuw.css';
import '../../css/d/dk71nilir.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s8dixqbuw"/><path class="dk71nilir"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:dollar-circle-outline",
	});
}

export default Component;
