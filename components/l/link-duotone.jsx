import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z4k_ilhqp.css';
import '../../css/e/e12cvnwny.css';
import '../../css/m/m2bg69b8m.css';
import '../../css/o/ousugemag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z4k_ilhqp"/><path class="e12cvnwny"/><path class="m2bg69b8m"/><path class="ousugemag"/></g>`,
		"fallback": "kineticons:link-duotone",
	});
}

export default Component;
