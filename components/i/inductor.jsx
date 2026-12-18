import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cri3a8bjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cri3a8bjx"/><line x1="4.5" x2="19.5" y1="8.5" y2="8.5"/></g>`,
		"fallback": "nodo:inductor",
	});
}

export default Component;
