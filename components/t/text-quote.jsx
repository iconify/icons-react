import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/t8v2n_leu.css';
import '../../css/e/ev3rrpb_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="t8v2n_leu"/><path class="ev3rrpb_n"/></g>`,
		"fallback": "withicons-retro:text-quote",
	});
}

export default Component;
