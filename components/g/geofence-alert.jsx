import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwzlq91rt.css';
import '../../css/j/jhgk0ib4y.css';
import '../../css/p/p7e3-qx4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dwzlq91rt"/><circle class="jhgk0ib4y"/><path class="p7e3-qx4n"/></g>`,
		"fallback": "nodo:geofence-alert",
	});
}

export default Component;
