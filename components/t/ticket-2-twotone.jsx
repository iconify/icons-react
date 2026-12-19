import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/alf66tb6j.css';
import '../../css/u/u2no1jbjc.css';
import '../../css/q/qk660rhic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="alf66tb6j"/><path class="u2no1jbjc"/><path class="qk660rhic"/></g>`,
		"fallback": "fmicon:ticket-2-twotone",
	});
}

export default Component;
