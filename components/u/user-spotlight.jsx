import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t8-l2ubqr.css';
import '../../css/i/ixpn2vbwc.css';
import '../../css/f/ftdjlk0cq.css';
import '../../css/u/uh6mzobss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t8-l2ubqr"/><path class="ixpn2vbwc"/><circle class="ftdjlk0cq"/><path class="uh6mzobss"/></g>`,
		"fallback": "nodo:user-spotlight",
	});
}

export default Component;
