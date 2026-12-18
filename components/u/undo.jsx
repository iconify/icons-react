import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/co2vpip_p.css';
import '../../css/w/wc0oopb1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="co2vpip_p"/><path class="wc0oopb1y"/></g>`,
		"fallback": "nodo:undo",
	});
}

export default Component;
