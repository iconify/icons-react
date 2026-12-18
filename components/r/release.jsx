import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nclji64da.css';
import '../../css/n/no2zh0bil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nclji64da"/><line x1="12" x2="12" y1="17" y2="3.5"/><path class="no2zh0bil"/></g>`,
		"fallback": "nodo:release",
	});
}

export default Component;
