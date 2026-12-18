import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/elfcqpd2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="elfcqpd2e"/><line x1="11" x2="11" y1="3" y2="8.5"/><line x1="15" x2="15" y1="8.5" y2="11"/><line x1="15" x2="4" y1="11" y2="21"/></g>`,
		"fallback": "nodo:boom-mic",
	});
}

export default Component;
