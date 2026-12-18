import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qhij5nbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qhij5nbdy"/><line x1="5" x2="19" y1="9.5" y2="9.5"/><line x1="7" x2="17" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:chart-funnel",
	});
}

export default Component;
