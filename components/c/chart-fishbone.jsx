import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dr4ov46zg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="17.5" y1="12" y2="12"/><path class="dr4ov46zg"/><line x1="5" x2="8.5" y1="5.5" y2="12"/><line x1="5" x2="8.5" y1="18.5" y2="12"/><line x1="10.5" x2="14" y1="5.5" y2="12"/><line x1="10.5" x2="14" y1="18.5" y2="12"/></g>`,
		"fallback": "nodo:chart-fishbone",
	});
}

export default Component;
