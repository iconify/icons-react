import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qleos3peq.css';
import '../../css/o/owpztgblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qleos3peq"/><path class="owpztgblr"/></g>`,
		"fallback": "nodo:scale-bar",
	});
}

export default Component;
