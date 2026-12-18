import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0s561ses.css';
import '../../css/n/nd87qqb2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o0s561ses"/><path class="nd87qqb2u"/><line x1="12" x2="12" y1="8" y2="11.5"/></g>`,
		"fallback": "nodo:blueprint",
	});
}

export default Component;
