import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s8dixqbuw.css';
import '../../css/d/dk71nilir.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s8dixqbuw"/><path class="dk71nilir"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:dollar-square-outline",
	});
}

export default Component;
