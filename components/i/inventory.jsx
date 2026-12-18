import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mgky0zb7f.css';
import '../../css/r/ru760hl1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="4" y1="3" y2="21"/><line x1="20" x2="20" y1="3" y2="21"/><line x1="4" x2="20" y1="10.5" y2="10.5"/><line x1="4" x2="20" y1="19" y2="19"/><path class="mgky0zb7f"/><line x1="11.5" x2="11.5" y1="7" y2="10.5"/><path class="ru760hl1s"/></g>`,
		"fallback": "nodo:inventory",
	});
}

export default Component;
