import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sy_9w_bug.css';
import '../../css/t/tj-9e_bwm.css';
import '../../css/f/fw3pl1bdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sy_9w_bug"/><path class="tj-9e_bwm"/><path class="sy_9w_bug"/><path class="fw3pl1bdu"/></g>`,
		"fallback": "kineticons:magnet-duotone",
	});
}

export default Component;
