import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q257do58p.css';
import '../../css/h/h0r2b5r_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q257do58p"/><circle class="h0r2b5r_z"/></g>`,
		"fallback": "nodo:seal",
	});
}

export default Component;
