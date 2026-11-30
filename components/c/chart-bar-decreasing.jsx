import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/d/d-kd4zb6l.css';
import '../../css/j/j4po9lbmx.css';
import '../../css/k/kq4srebpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vajax-0mf"/><path class="d-kd4zb6l"/><path class="j4po9lbmx"/><path class="kq4srebpe"/></g>`,
		"fallback": "kineticons:chart-bar-decreasing",
	});
}

export default Component;
