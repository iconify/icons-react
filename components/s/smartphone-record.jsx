import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w07wvgbry.css';
import '../../css/z/zamxbmubp.css';
import '../../css/z/zq9zv-bdr.css';
import '../../css/e/eckbdzbcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w07wvgbry"/><path class="zamxbmubp"/><path class="zq9zv-bdr"/><path class="eckbdzbcr"/></g>`,
		"fallback": "iconaut:smartphone-record",
	});
}

export default Component;
