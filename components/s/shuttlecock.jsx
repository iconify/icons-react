import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n9j1s6x2o.css';
import '../../css/w/wx5z-acma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n9j1s6x2o"/><line x1="7.74" x2="16.26" y1="11" y2="11"/><path class="wx5z-acma"/></g>`,
		"fallback": "nodo:shuttlecock",
	});
}

export default Component;
