import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z2cu1n7fz.css';
import '../../css/n/nx63ihb6s.css';
import '../../css/f/f3iomibrz.css';
import '../../css/f/fw5k2ibpp.css';
import '../../css/r/r12ejybtl.css';
import '../../css/q/q9j4-c26q.css';
import '../../css/b/begj9acai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z2cu1n7fz"/><path class="nx63ihb6s"/><path class="f3iomibrz"/><path class="fw5k2ibpp"/><path class="r12ejybtl"/><path class="q9j4-c26q"/><path class="begj9acai"/><path class="z2cu1n7fz"/></g>`,
		"fallback": "kineticons:bandage-duotone",
	});
}

export default Component;
