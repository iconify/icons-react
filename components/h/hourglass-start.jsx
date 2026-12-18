import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iylbmbvcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iylbmbvcj"/><line x1="5" x2="19" y1="3" y2="3"/><line x1="5" x2="19" y1="21" y2="21"/><line x1="6.5" x2="17.5" y1="6.5" y2="6.5"/></g>`,
		"fallback": "nodo:hourglass-start",
	});
}

export default Component;
