import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n_ai1wb_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n_ai1wb_p"/><line x1="14.5" x2="16.5" y1="10" y2="12"/></g>`,
		"fallback": "nodo:ski-goggles",
	});
}

export default Component;
