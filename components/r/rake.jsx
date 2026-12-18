import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqdu38mbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="14.5"/><line x1="5" x2="19" y1="14.5" y2="14.5"/><path class="rqdu38mbg"/></g>`,
		"fallback": "nodo:rake",
	});
}

export default Component;
