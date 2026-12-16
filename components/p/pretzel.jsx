import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g7zmkibck.css';
import '../../css/w/we_doqiad.css';
import '../../css/r/rcqzrw5ft.css';
import '../../css/q/q06sked2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="g7zmkibck wm-shadow"/><path class="we_doqiad wm-shadow"/><path class="rcqzrw5ft"/><path class="q06sked2a"/></g>`,
		"fallback": "withicons-brutal:pretzel",
	});
}

export default Component;
