import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nhcaejmcn.css';
import '../../css/m/mbu_e1bfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nhcaejmcn"/><path class="mbu_e1bfb"/></g>`,
		"fallback": "nodo:drop-shadow",
	});
}

export default Component;
