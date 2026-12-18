import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvfuq_bhy.css';
import '../../css/j/jahyn5b9g.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="9" y1="9.5" y2="5"/><path class="fvfuq_bhy"/><line x1="9" x2="4.5" y1="14.5" y2="19"/><path class="jahyn5b9g"/><line x1="12.5" x2="20.5" y1="5.5" y2="5.5"/><line x1="12.5" x2="17" y1="9" y2="9"/><path class="w169wwp-q"/></g>`,
		"fallback": "nodo:transactions-download",
	});
}

export default Component;
