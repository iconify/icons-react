import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9-7-8-2z.css';
import '../../css/n/njou3pbkr.css';
import '../../css/c/c6tmdd2mc.css';
import '../../css/i/iyom3zkbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e9-7-8-2z"/><line x1="12" x2="12" y1="6.75" y2="12.5"/><path class="njou3pbkr"/><rect class="c6tmdd2mc"/><rect class="iyom3zkbq"/></g>`,
		"fallback": "nodo:hoverboard",
	});
}

export default Component;
