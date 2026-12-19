import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfkbj3byg.css';
import '../../css/g/gr2zdlwph.css';
import '../../css/j/je6zq0ydt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mfkbj3byg"/><path class="gr2zdlwph"/><path class="je6zq0ydt"/></g>`,
		"fallback": "fmicon:layer-bold",
	});
}

export default Component;
