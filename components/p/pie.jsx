import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wl8-_zbqo.css';
import '../../css/f/f19ci14wc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wl8-_zbqo"/><line x1="8.75" x2="9.5" y1="10.75" y2="12"/><line x1="12" x2="12" y1="10.5" y2="12"/><line x1="15.25" x2="14.5" y1="10.75" y2="12"/><path class="f19ci14wc"/></g>`,
		"fallback": "nodo:pie",
	});
}

export default Component;
