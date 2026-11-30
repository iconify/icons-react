import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cdasuebxi.css';
import '../../css/z/zv-d4d89x.css';
import '../../css/h/hjfrwcbak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cdasuebxi"/><path class="zv-d4d89x"/><path class="hjfrwcbak"/></g>`,
		"fallback": "kineticons:external-filled",
	});
}

export default Component;
