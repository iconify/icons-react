import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s8p81xbyd.css';
import '../../css/d/dhy5bs5ug.css';
import '../../css/p/pt3-op2zr.css';
import '../../css/k/ko5hodt_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s8p81xbyd"/><path class="dhy5bs5ug"/><path class="s8p81xbyd"/><path class="pt3-op2zr"/><path class="ko5hodt_t"/></g>`,
		"fallback": "kineticons:ham-duotone",
	});
}

export default Component;
