import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/czmon4bgq.css';
import '../../css/i/i-jjsgbfk.css';
import '../../css/r/ry9nf5bxs.css';
import '../../css/r/ru30sudvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="czmon4bgq"/><path class="i-jjsgbfk"/><circle class="ry9nf5bxs"/><path class="ru30sudvy"/><line x1="7.5" x2="12" y1="11.5" y2="11.5"/><line x1="7.5" x2="9.5" y1="15" y2="15"/></g>`,
		"fallback": "nodo:invoice-check",
	});
}

export default Component;
