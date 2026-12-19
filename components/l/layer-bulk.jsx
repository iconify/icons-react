import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfkbj3byg.css';
import '../../css/q/q2x1mubhr.css';
import '../../css/f/f9v-1-bdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mfkbj3byg"/><path class="q2x1mubhr"/><path class="f9v-1-bdi"/></g>`,
		"fallback": "fmicon:layer-bulk",
	});
}

export default Component;
