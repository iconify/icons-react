import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ragf5up-u.css';
import '../../css/z/zw5201bwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7" x2="7" y1="20" y2="4"/><path class="ragf5up-u"/><line x1="17" x2="17" y1="20" y2="4"/><path class="zw5201bwc"/></g>`,
		"fallback": "nodo:arrows-up",
	});
}

export default Component;
