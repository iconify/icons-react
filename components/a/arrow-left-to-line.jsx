import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/juecof49z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="20.5" x2="8.5" y1="12" y2="12"/><path class="juecof49z"/><line x1="4" x2="4" y1="5" y2="19"/></g>`,
		"fallback": "nodo:arrow-left-to-line",
	});
}

export default Component;
