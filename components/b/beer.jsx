import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cw4w7abpd.css';
import '../../css/d/ddg89q_or.css';
import '../../css/p/p47e7s_wn.css';
import '../../css/g/g56666b9x.css';
import '../../css/y/y7oixpbmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cw4w7abpd wm-shadow"/><path class="ddg89q_or wm-shadow"/><path class="p47e7s_wn"/><path class="g56666b9x"/><path class="y7oixpbmy"/></g>`,
		"fallback": "withicons-brutal:beer",
	});
}

export default Component;
