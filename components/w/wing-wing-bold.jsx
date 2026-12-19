import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ummrpi3_i.css';
import '../../css/g/g13khiwoj.css';
import '../../css/f/f4fp51b6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ummrpi3_i"/><path class="g13khiwoj"/><path class="f4fp51b6k"/></g>`,
		"fallback": "fmicon:wing-wing-bold",
	});
}

export default Component;
