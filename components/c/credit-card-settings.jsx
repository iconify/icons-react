import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7fi6eb_o.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q7fi6eb_o"/><line x1="2.5" x2="21.5" y1="9.5" y2="9.5"/><line x1="6" x2="9" y1="15" y2="15"/><path class="yghwbpbka"/></g>`,
		"fallback": "nodo:credit-card-settings",
	});
}

export default Component;
