import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o_9k_wb6y.css';
import '../../css/g/gqojjebiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o_9k_wb6y"/><path class="gqojjebiz wm-s"/></g>`,
		"fallback": "withicons:heater",
	});
}

export default Component;
