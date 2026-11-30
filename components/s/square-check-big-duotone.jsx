import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/x/x_dwqwivu.css';
import '../../css/u/uragy736b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="x_dwqwivu"/><path class="uragy736b"/></g>`,
		"fallback": "kineticons:square-check-big-duotone",
	});
}

export default Component;
