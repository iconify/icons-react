import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/f/f8n7w7psj.css';
import '../../css/v/vajax-0mf.css';
import '../../css/v/vplt43bvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="f8n7w7psj"/><path class="vajax-0mf"/><path class="vplt43bvv"/></g>`,
		"fallback": "kineticons:chart-spline-duotone",
	});
}

export default Component;
