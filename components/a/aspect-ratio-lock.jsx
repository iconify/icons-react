import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7fi6eb_o.css';
import '../../css/v/vrj3ez29q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q7fi6eb_o"/><path class="vrj3ez29q"/></g>`,
		"fallback": "nodo:aspect-ratio-lock",
	});
}

export default Component;
