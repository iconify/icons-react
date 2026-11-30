import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/e/ey1undbcc.css';
import '../../css/l/lq_r5acjw.css';
import '../../css/w/wpkjvwb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ey1undbcc"/><path class="lq_r5acjw"/><path class="wpkjvwb5c"/></g>`,
		"fallback": "kineticons:percent-duotone",
	});
}

export default Component;
