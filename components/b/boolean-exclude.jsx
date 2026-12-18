import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye2x0gbth.css';
import '../../css/f/fi6kecb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ye2x0gbth"/><rect class="fi6kecb6y"/></g>`,
		"fallback": "nodo:boolean-exclude",
	});
}

export default Component;
