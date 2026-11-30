import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g1--v04yk.css';
import '../../css/h/h8c5cjbyi.css';
import '../../css/k/kmmd66rbx.css';
import '../../css/a/ax5s5hb4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g1--v04yk"/><path class="h8c5cjbyi"/><path class="kmmd66rbx"/><path class="ax5s5hb4q"/></g>`,
		"fallback": "kineticons:volume-off-filled",
	});
}

export default Component;
