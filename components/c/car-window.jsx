import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ojgruz7kq.css';
import '../../css/x/x1w5-yyzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ojgruz7kq"/><line x1="6.18" x2="21" y1="8.5" y2="8.5"/><path class="x1w5-yyzy"/></g>`,
		"fallback": "nodo:car-window",
	});
}

export default Component;
