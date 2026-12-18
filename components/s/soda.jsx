import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/on2gcab4k.css';
import '../../css/h/hx5rp4bzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="on2gcab4k"/><line x1="4.75" x2="19.25" y1="10" y2="10"/><path class="hx5rp4bzs"/></g>`,
		"fallback": "nodo:soda",
	});
}

export default Component;
