import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><line x1="7.5" x2="7.5" y1="16.5" y2="11"/><line x1="11.5" x2="11.5" y1="11" y2="7"/><line x1="15.5" x2="15.5" y1="7" y2="10.5"/><line x1="19.5" x2="19.5" y1="16.5" y2="10.5"/></g>`,
		"fallback": "nodo:chart-waterfall",
	});
}

export default Component;
