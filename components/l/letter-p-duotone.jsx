import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c3qrg4bbr.css';
import '../../css/o/og-c-8hch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c3qrg4bbr"/><path class="og-c-8hch"/></g>`,
		"fallback": "kineticons:letter-p-duotone",
	});
}

export default Component;
