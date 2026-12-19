import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oixmh7bes.css';
import '../../css/h/h7ekceg3v.css';
import '../../css/q/q9j9jmt5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oixmh7bes"/><path class="h7ekceg3v"/><path class="q9j9jmt5r"/></g>`,
		"fallback": "fmicon:tag-2-outline",
	});
}

export default Component;
