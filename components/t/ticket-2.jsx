import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/alf66tb6j.css';
import '../../css/r/ry9tz9myz.css';
import '../../css/h/hjvrgg65d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="alf66tb6j"/><path class="ry9tz9myz"/><path class="hjvrgg65d"/></g>`,
		"fallback": "fmicon:ticket-2",
	});
}

export default Component;
