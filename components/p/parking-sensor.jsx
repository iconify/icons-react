import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qd41ahbws.css';
import '../../css/v/vwovzbbdk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qd41ahbws"/><line x1="7.5" x2="16.5" y1="7" y2="7"/><line x1="7.5" x2="16.5" y1="11.75" y2="11.75"/><path class="vwovzbbdk"/></g>`,
		"fallback": "nodo:parking-sensor",
	});
}

export default Component;
