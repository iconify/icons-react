import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fy896exdq.css';
import '../../css/n/nr4u2nbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fy896exdq"/><path class="nr4u2nbld"/></g>`,
		"fallback": "nodo:ghost",
	});
}

export default Component;
