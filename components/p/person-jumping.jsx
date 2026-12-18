import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vwv921b0x.css';
import '../../css/m/mq7trycxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="vwv921b0x"/><path class="mq7trycxd"/><line x1="5" x2="19" y1="21.25" y2="21.25"/></g>`,
		"fallback": "nodo:person-jumping",
	});
}

export default Component;
