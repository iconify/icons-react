import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p2urnh4gc.css';
import '../../css/j/jo7s8zz_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p2urnh4gc"/><path class="jo7s8zz_p"/><line x1="12" x2="12" y1="2.75" y2="4.25"/><line x1="3" x2="4.25" y1="4.25" y2="5.5"/><line x1="21" x2="19.75" y1="4.25" y2="5.5"/></g>`,
		"fallback": "nodo:hands-up",
	});
}

export default Component;
