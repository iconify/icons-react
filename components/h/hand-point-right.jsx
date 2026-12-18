import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rstu-413g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rstu-413g"/><line x1="13.25" x2="10.5" y1="11" y2="11"/></g>`,
		"fallback": "nodo:hand-point-right",
	});
}

export default Component;
