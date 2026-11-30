import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/s/sh_0abcpm.css';
import '../../css/i/im__e2oek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nxab-kxlu"/><path class="sh_0abcpm"/><path class="im__e2oek"/></g>`,
		"fallback": "kineticons:arrow-right-from-line",
	});
}

export default Component;
