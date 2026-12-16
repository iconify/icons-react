import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dzqp9qbun.css';
import '../../css/f/fvp0h1bsk.css';
import '../../css/m/miknsv_yb.css';
import '../../css/r/ribztnbaj.css';
import '../../css/u/uo0rbsb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dzqp9qbun"/><path class="fvp0h1bsk wm-s"/><path class="miknsv_yb wm-s"/><path class="ribztnbaj"/><path class="uo0rbsb3s wm-a"/></g>`,
		"fallback": "withicons:camera-plus-duo",
	});
}

export default Component;
