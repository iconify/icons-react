import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f0ml36fde.css';
import '../../css/j/jihkmta3c.css';
import '../../css/q/qtr4db1jn.css';
import '../../css/e/e1jy21bsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f0ml36fde"/><path class="jihkmta3c"/><path class="qtr4db1jn"/><path class="jihkmta3c"/><path class="e1jy21bsg"/></g>`,
		"fallback": "kineticons:tube-lotion-duotone",
	});
}

export default Component;
