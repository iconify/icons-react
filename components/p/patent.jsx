import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/d/d4dh86s2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nh234736g"/><path class="d4dh86s2q"/><line x1="10.75" x2="13.25" y1="16.25" y2="16.25"/><line x1="8" x2="16" y1="18.75" y2="18.75"/></g>`,
		"fallback": "nodo:patent",
	});
}

export default Component;
