import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2400uhqp.css';
import '../../css/j/j35ltfa3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f2400uhqp"/><path class="j35ltfa3b"/></g>`,
		"fallback": "biskit:previous",
	});
}

export default Component;
