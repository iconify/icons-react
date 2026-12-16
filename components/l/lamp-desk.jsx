import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h-f-vx09h.css';
import '../../css/j/juvozp7-b.css';
import '../../css/x/xg0ak0b0y.css';
import '../../css/g/gn4pyszcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="h-f-vx09h wm-shadow"/><path class="juvozp7-b wm-shadow"/><path class="xg0ak0b0y"/><path class="gn4pyszcz"/></g>`,
		"fallback": "withicons-brutal:lamp-desk",
	});
}

export default Component;
