import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjrimdb0k.css';
import '../../css/w/wo4bclb-i.css';
import '../../css/n/nmktrh96o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hjrimdb0k"/><path class="wo4bclb-i"/><path class="nmktrh96o"/><line x1="8" x2="16" y1="10.5" y2="10.5"/><line x1="8" x2="12" y1="14" y2="14"/></g>`,
		"fallback": "nodo:calendar-tear-off",
	});
}

export default Component;
