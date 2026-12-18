import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/huj8kmboh.css';
import '../../css/d/dmnwifb8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="huj8kmboh"/><path class="dmnwifb8v"/></g>`,
		"fallback": "nodo:ottoman",
	});
}

export default Component;
