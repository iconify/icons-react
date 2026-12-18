import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3x_mpb0m.css';
import '../../css/m/msdih1bfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d3x_mpb0m"/><path class="msdih1bfw"/><line x1="7" x2="7" y1="6.24" y2="3.25"/><line x1="10" x2="10" y1="5" y2="2.75"/><line x1="13" x2="13" y1="6.24" y2="3.25"/></g>`,
		"fallback": "nodo:heart-organ",
	});
}

export default Component;
