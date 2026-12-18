import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ca3hbb3bc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ca3hbb3bc"/><line x1="12" x2="12" y1="8" y2="14.5"/><line x1="8.75" x2="15.25" y1="11.25" y2="11.25"/></g>`,
		"fallback": "nodo:health-insurance",
	});
}

export default Component;
