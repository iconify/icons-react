import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/e/elc06ob4j.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/r/r_e_atbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="elc06ob4j"/><path class="l0v-b4kbr"/><path class="r_e_atbez"/></g>`,
		"fallback": "kineticons:badge-indian-rupee-duotone",
	});
}

export default Component;
