import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i61z3eb5g.css';
import '../../css/c/czwc4wb9m.css';
import '../../css/v/vg496nb8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i61z3eb5g"/><line x1="3" x2="21" y1="9" y2="9"/><path class="czwc4wb9m"/><line x1="9.5" x2="9.5" y1="9" y2="20.5"/><path class="vg496nb8q"/></g>`,
		"fallback": "nodo:table-download",
	});
}

export default Component;
