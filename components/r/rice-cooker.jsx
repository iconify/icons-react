import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r6qh3_bkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r6qh3_bkl"/><line x1="9.5" x2="14.5" y1="15.75" y2="15.75"/></g>`,
		"fallback": "nodo:rice-cooker",
	});
}

export default Component;
