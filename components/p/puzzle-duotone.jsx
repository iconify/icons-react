import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vfqx4tbkn.css';
import '../../css/n/nh3bqnbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vfqx4tbkn"/><path class="nh3bqnbwm"/></g>`,
		"fallback": "fmicon:puzzle-duotone",
	});
}

export default Component;
