import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w20ilc_uh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w20ilc_uh"/><line x1="9.5" x2="6.5" y1="9.5" y2="6.5"/><line x1="14.5" x2="17.5" y1="9.5" y2="6.5"/><line x1="14.5" x2="17.5" y1="14.5" y2="17.5"/><line x1="9.5" x2="6.5" y1="14.5" y2="17.5"/></g>`,
		"fallback": "nodo:fullscreen",
	});
}

export default Component;
