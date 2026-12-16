import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/admmc5k7u.css';
import '../../css/s/sgwb8ybee.css';
import '../../css/v/vzmlgdclq.css';
import '../../css/w/wvlhj0b6d.css';
import '../../css/q/q4q3-4b2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="admmc5k7u wm-shadow"/><path class="sgwb8ybee"/><path class="vzmlgdclq"/><path class="wvlhj0b6d"/><path class="q4q3-4b2d"/></g>`,
		"fallback": "withicons-retro:bed-double",
	});
}

export default Component;
