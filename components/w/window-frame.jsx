import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vid9czftt.css';
import '../../css/o/ojh-4mb8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vid9czftt"/><rect class="ojh-4mb8z"/><line x1="12" x2="12" y1="3.5" y2="17.75"/><line x1="5" x2="19" y1="10.5" y2="10.5"/></g>`,
		"fallback": "nodo:window-frame",
	});
}

export default Component;
