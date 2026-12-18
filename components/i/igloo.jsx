import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/so678hb-y.css';
import '../../css/o/o8cxin4mx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="so678hb-y"/><path class="o8cxin4mx"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:igloo",
	});
}

export default Component;
