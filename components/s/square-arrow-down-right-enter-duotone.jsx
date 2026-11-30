import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5-kp_pgo.css';
import '../../css/p/pfaqvkwgv.css';
import '../../css/t/tns1-ur3v.css';
import '../../css/j/jyvpxvbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m5-kp_pgo"/><path class="pfaqvkwgv"/><path class="tns1-ur3v"/><path class="jyvpxvbqu"/></g>`,
		"fallback": "kineticons:square-arrow-down-right-enter-duotone",
	});
}

export default Component;
