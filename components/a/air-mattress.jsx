import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8hn1ub2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r8hn1ub2x"/><line x1="7.5" x2="7.5" y1="8" y2="16"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="16.5" x2="16.5" y1="8" y2="16"/></g>`,
		"fallback": "nodo:air-mattress",
	});
}

export default Component;
