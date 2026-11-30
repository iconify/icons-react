import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qjavnub5p.css';
import '../../css/w/wj2bk6xwk.css';
import '../../css/m/m7983bbfr.css';
import '../../css/q/qjv88ob2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qjavnub5p"/><path class="wj2bk6xwk"/><path class="m7983bbfr"/><path class="qjv88ob2e"/></g>`,
		"fallback": "kineticons:line-height",
	});
}

export default Component;
