import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhhuxjlau.css';
import '../../css/v/v6ua2k3mf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dhhuxjlau"/><path class="v6ua2k3mf"/><line x1="4.5" x2="17.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:electric-kettle",
	});
}

export default Component;
