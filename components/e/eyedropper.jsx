import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fsci3_hps.css';
import '../../css/q/qpg8p9j9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fsci3_hps"/><line x1="9.66" x2="15.31" y1="8.69" y2="14.34"/><path class="qpg8p9j9h"/></g>`,
		"fallback": "nodo:eyedropper",
	});
}

export default Component;
