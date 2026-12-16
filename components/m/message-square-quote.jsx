import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kp-3gxbof.css';
import '../../css/g/gg204_b7r.css';
import '../../css/c/cnhqjy5mb.css';
import '../../css/t/tld3d28kx.css';
import '../../css/h/hp62lcexr.css';
import '../../css/r/rxxgybqfh.css';
import '../../css/f/fbr6rhl0b.css';
import '../../css/x/x9qcp0a5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kp-3gxbof wm-shadow"/><path class="gg204_b7r wm-k"/><path class="cnhqjy5mb wm-k"/><path class="tld3d28kx wm-k"/><path class="hp62lcexr wm-k"/><path class="rxxgybqfh wm-shine"/><path class="fbr6rhl0b wm-k"/><path class="wm-a x9qcp0a5l"/>`,
		"fallback": "withicons-plush:message-square-quote",
	});
}

export default Component;
