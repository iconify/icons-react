import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4gncfipp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f4gncfipp"/><line x1="9.5" x2="9.5" y1="12" y2="19.5"/><line x1="14.5" x2="14.5" y1="12" y2="19.5"/><line x1="10.5" x2="10.5" y1="19.5" y2="21.25"/><line x1="13.5" x2="13.5" y1="19.5" y2="21.25"/></g>`,
		"fallback": "nodo:space-shuttle",
	});
}

export default Component;
