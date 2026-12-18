import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tlel1r5wc.css';
import '../../css/f/f43kncbyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tlel1r5wc"/><line x1="8" x2="8" y1="3" y2="8"/><line x1="12" x2="12" y1="3" y2="8"/><line x1="16" x2="16" y1="3" y2="8"/><path class="f43kncbyp"/></g>`,
		"fallback": "nodo:sketchbook",
	});
}

export default Component;
