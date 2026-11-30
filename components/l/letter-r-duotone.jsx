import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jtdu9dh0m.css';
import '../../css/c/c3qrg4bbr.css';
import '../../css/y/yhq-9aczm.css';
import '../../css/o/og-c-8hch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jtdu9dh0m"/><path class="c3qrg4bbr"/><path class="yhq-9aczm"/><path class="og-c-8hch"/></g>`,
		"fallback": "kineticons:letter-r-duotone",
	});
}

export default Component;
