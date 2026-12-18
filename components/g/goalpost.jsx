import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/agb_ilbug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="3" y2="21"/><line x1="17.5" x2="17.5" y1="3" y2="21"/><line x1="6.5" x2="17.5" y1="14" y2="14"/><path class="agb_ilbug"/></g>`,
		"fallback": "nodo:goalpost",
	});
}

export default Component;
