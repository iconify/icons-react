import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uav2wwtrh.css';
import '../../css/n/ni_sx2buw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uav2wwtrh"/><line x1="11" x2="11" y1="7.5" y2="12"/><line x1="4.5" x2="4.5" y1="3" y2="11"/><path class="ni_sx2buw"/></g>`,
		"fallback": "nodo:hand-scroll",
	});
}

export default Component;
