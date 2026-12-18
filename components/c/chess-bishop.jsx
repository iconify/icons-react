import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1n2j7x0m.css';
import '../../css/c/cx-_gs83r.css';
import '../../css/d/dcnjedjoy.css';
import '../../css/k/kwvav1b0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x1n2j7x0m"/><circle class="cx-_gs83r"/><line x1="11" x2="13.25" y1="11" y2="8.75"/><path class="dcnjedjoy"/><rect class="kwvav1b0n"/><line x1="8.25" x2="15.75" y1="14.25" y2="14.25"/></g>`,
		"fallback": "nodo:chess-bishop",
	});
}

export default Component;
