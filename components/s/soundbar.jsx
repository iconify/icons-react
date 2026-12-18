import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh17gvbhp.css';
import '../../css/m/mrn31ub0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dh17gvbhp"/><line x1="7" x2="17" y1="15.5" y2="15.5"/><path class="mrn31ub0w"/></g>`,
		"fallback": "nodo:soundbar",
	});
}

export default Component;
