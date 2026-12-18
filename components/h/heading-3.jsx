import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpgyz0rff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="3.5" y1="5" y2="19"/><line x1="11.5" x2="11.5" y1="5" y2="19"/><line x1="3.5" x2="11.5" y1="12" y2="12"/><path class="qpgyz0rff"/></g>`,
		"fallback": "nodo:heading-3",
	});
}

export default Component;
