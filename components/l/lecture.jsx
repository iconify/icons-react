import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xe53owbmy.css';
import '../../css/p/pxp6zpbgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xe53owbmy"/><path class="pxp6zpbgr"/><line x1="7" x2="17" y1="20.75" y2="20.75"/></g>`,
		"fallback": "nodo:lecture",
	});
}

export default Component;
