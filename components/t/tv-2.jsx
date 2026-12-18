import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rk52v8l5q.css';
import '../../css/z/z0x44yblq.css';
import '../../css/g/g-1e1luwc.css';
import '../../css/f/f9hpy7buz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rk52v8l5q"/><path class="z0x44yblq"/><path class="g-1e1luwc"/><path class="f9hpy7buz"/></g>`,
		"fallback": "biskit:tv-2",
	});
}

export default Component;
