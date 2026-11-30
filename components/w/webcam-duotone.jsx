import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vmk7neyay.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/u/uadefenvd.css';
import '../../css/o/onqhcnh3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vmk7neyay"/><path class="vmk7neyay"/><path class="g-kmxqb-l"/><path class="uadefenvd"/><path class="onqhcnh3x"/></g>`,
		"fallback": "kineticons:webcam-duotone",
	});
}

export default Component;
