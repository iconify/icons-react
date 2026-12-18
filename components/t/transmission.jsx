import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gc4-wjbia.css';
import '../../css/m/mxldclb6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gc4-wjbia"/><path class="mxldclb6z"/></g>`,
		"fallback": "biskit:transmission",
	});
}

export default Component;
